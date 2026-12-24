package io.github.axelcorral.meteopixel;

import android.Manifest;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.location.Address;
import android.location.Geocoder;
import android.location.Location;
import android.location.LocationManager;
import android.os.Build;
import android.os.CancellationSignal;
import android.text.format.DateFormat;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** La météo et le choix du décor : les mêmes règles que widget.js. */
final class Meteo {
  static final String ART = "https://widget-meteo-pixel.vercel.app/v2/";
  static final class Introuvable extends IOException {}
  static final class SansPosition extends IOException {}

  private static JSONObject tables;
  static synchronized JSONObject tables(Context c) {
    if (tables == null) try (InputStream in = c.getAssets().open("donnees.json")) { tables = new JSONObject(new String(lire(in), "UTF-8")); } catch (Exception e) { throw new IllegalStateException(e); }
    return tables;
  }
  static SharedPreferences memoire(Context c) { return c.getSharedPreferences("meteo", Context.MODE_PRIVATE); }

  static byte[] lire(InputStream in) throws IOException {
    ByteArrayOutputStream out = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n;
    while ((n = in.read(b)) > 0) out.write(b, 0, n);
    return out.toByteArray();
  }
  static byte[] charger(String url) throws IOException {
    HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
    h.setConnectTimeout(10000); h.setReadTimeout(12000);
    try {
      if (h.getResponseCode() != 200) throw new IOException("HTTP " + h.getResponseCode());
      try (InputStream in = h.getInputStream()) { return lire(in); }
    } finally { h.disconnect(); }
  }
  static JSONObject demander(String url) throws IOException, JSONException { return new JSONObject(new String(charger(url), "UTF-8")); }

  static double km(double a, double b, double c, double d) { return Math.hypot(a - c, (b - d) * Math.cos(a * Math.PI / 180)) * 111.2; }
  /** Le lieu le plus proche d'une liste, s'il est à moins de portee km (ou de son propre rayon). */
  static String proche(JSONArray liste, double la, double lo, double portee) throws JSONException {
    double loin = 1e9; JSONArray ici = null;
    for (int i = 0; i < liste.length(); i++) { JSONArray s = liste.getJSONArray(i); double k = km(la, lo, s.getDouble(1), s.getDouble(2)); if (k < loin) { loin = k; ici = s; } }
    return ici != null && loin < (ici.length() > 3 ? ici.getDouble(3) : portee) ? ici.getString(0) : null;
  }
  static JSONArray chercher(String nom, String langue) throws IOException, JSONException {
    JSONArray r = demander("https://geocoding-api.open-meteo.com/v1/search?count=10&language=" + langue + "&name=" + URLEncoder.encode(nom, "UTF-8")).optJSONArray("results");
    return r == null ? new JSONArray() : r;
  }
  static String climat(double la, double lo) throws IOException, JSONException {
    JSONObject p = demander(String.format(Locale.US, "https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=PRECTOTCORR,T2M&community=AG&longitude=%.1f&latitude=%.1f&format=JSON", lo, la)).getJSONObject("properties").getJSONObject("parameter");
    JSONObject t = p.getJSONObject("T2M"); double pluie = p.getJSONObject("PRECTOTCORR").getDouble("ANN") * 365, chaud = t.getDouble("ANN"), bas = 99;
    for (java.util.Iterator<String> k = t.keys(); k.hasNext(); ) bas = Math.min(bas, t.getDouble(k.next()));
    return chaud > 0 && pluie < 10 * chaud + 150 ? "desert" : pluie >= 1500 && bas >= 18 ? "jungle" : null;
  }
  static String decor(double la, double lo, double gens) throws IOException, JSONException {
    if (km(la, lo, 43.69, -1.41) < 5.5) return "seignosse";
    StringBuilder a = new StringBuilder(String.format(Locale.US, "%.3f", la)), b = new StringBuilder(String.format(Locale.US, "%.3f", lo));
    for (int[] r : new int[][] {{2, 8}, {4, 12}, {8, 8}}) for (int i = 0; i < r[1]; i++) {
      double t = (double) i / r[1] * 2 * Math.PI;
      a.append(String.format(Locale.US, ",%.3f", la + r[0] * Math.cos(t) / 111.2));
      b.append(String.format(Locale.US, ",%.3f", lo + r[0] * Math.sin(t) / (111.2 * Math.cos(la * Math.PI / 180))));
    }
    JSONArray h = demander("https://api.open-meteo.com/v1/elevation?latitude=" + a + "&longitude=" + b).getJSONArray("elevation");
    int mer = 0; double haut = -1e9, ici = h.getDouble(0);
    for (int i = 0; i < h.length(); i++) { double x = h.getDouble(i); haut = Math.max(haut, x); if (i >= 1 && i < 21 && x <= 0 && x > -10) mer++; }
    if (mer >= 3) return "mer";
    if (gens >= 100000) return "ville";
    String sauvage = Math.abs(la) < 48 ? climat(la, lo) : null;
    if (sauvage != null) return sauvage;
    if (ici >= 600 || haut - ici >= 500) return "montagne";
    return gens >= 40000 ? "ville" : "campagne";
  }

  static boolean permis(Context c, String quoi) { return c.checkSelfPermission(quoi) == PackageManager.PERMISSION_GRANTED; }
  static boolean position(Context c) { return permis(c, Manifest.permission.ACCESS_COARSE_LOCATION) || permis(c, Manifest.permission.ACCESS_FINE_LOCATION); }
  static boolean partout(Context c) { return Build.VERSION.SDK_INT < 29 || permis(c, Manifest.permission.ACCESS_BACKGROUND_LOCATION); }

  /** La position du téléphone, ou null si Android ne la donne pas (app fermée sans « Toujours autoriser »). */
  static Location trouver(Context c) {
    if (!position(c)) return null;
    LocationManager m = c.getSystemService(LocationManager.class);
    Location mieux = null;
    List<String> tous;
    try { tous = m.getProviders(true); } catch (Exception e) { return null; }
    for (String p : tous) try { Location l = m.getLastKnownLocation(p); if (l != null && (mieux == null || l.getTime() > mieux.getTime())) mieux = l; } catch (SecurityException | IllegalArgumentException e) { /* source non permise */ }
    if (mieux != null && System.currentTimeMillis() - mieux.getTime() < 600000) return mieux;
    List<String> sources = new ArrayList<>(); // l'une peut rester muette : on essaie la suivante
    if (Build.VERSION.SDK_INT >= 31 && tous.contains(LocationManager.FUSED_PROVIDER)) sources.add(LocationManager.FUSED_PROVIDER);
    if (tous.contains(LocationManager.NETWORK_PROVIDER)) sources.add(LocationManager.NETWORK_PROVIDER);
    if (tous.contains(LocationManager.GPS_PROVIDER) && permis(c, Manifest.permission.ACCESS_FINE_LOCATION)) sources.add(LocationManager.GPS_PROVIDER);
    for (String s : sources) { Location l = demander(c, m, s); if (l != null) return l; }
    return mieux;
  }
  private static Location demander(Context c, LocationManager m, String source) {
    Location[] neuf = {null}; CountDownLatch attente = new CountDownLatch(1); int secondes = source.equals(LocationManager.GPS_PROVIDER) ? 20 : 8;
    try {
      if (Build.VERSION.SDK_INT >= 30) {
        CancellationSignal stop = new CancellationSignal();
        m.getCurrentLocation(source, stop, Runnable::run, l -> { neuf[0] = l; attente.countDown(); });
        if (!attente.await(secondes, TimeUnit.SECONDS)) stop.cancel();
      } else {
        android.location.LocationListener l = new android.location.LocationListener() {
          @Override public void onLocationChanged(Location x) { neuf[0] = x; attente.countDown(); }
          @Override public void onStatusChanged(String p, int s, android.os.Bundle b) {}
          @Override public void onProviderEnabled(String p) {}
          @Override public void onProviderDisabled(String p) {}
        };
        m.requestLocationUpdates(source, 0, 0, l, c.getMainLooper());
        attente.await(secondes, TimeUnit.SECONDS);
        m.removeUpdates(l);
      }
    } catch (SecurityException | IllegalArgumentException | InterruptedException e) { /* source suivante */ }
    return neuf[0];
  }

  static boolean fahrenheit() { String r = Locale.getDefault().getCountry(); return "US LR BS BZ KY PW".contains(r) && r.length() == 2; }
  static String cle(String ville) { return "donnees_" + ville.trim().toLowerCase(Locale.ROOT); }
  static JSONObject connu(Context c, String ville) { String s = memoire(c).getString(cle(ville), null); try { return s == null ? null : new JSONObject(s); } catch (JSONException e) { return null; } }

  /** Cherche le lieu, la météo et le décor, puis les garde sur le téléphone. */
  static JSONObject actualiser(Context c, String ville) throws IOException, JSONException {
    JSONObject t = tables(c), vieux = connu(c, ville);
    String langue = Locale.getDefault().getLanguage(), nom, lieu = null; double la, lo, gens = 0; String special = null;
    boolean ecrite = !ville.trim().isEmpty();
    if (ecrite) {
      JSONArray r = chercher(ville.trim(), langue);
      if (r.length() == 0) throw new Introuvable();
      JSONObject x = r.getJSONObject(0);
      if (x.optDouble("population", 0) < 5000) for (int i = 0; i < r.length(); i++) { JSONObject y = r.getJSONObject(i); if (y.getString("name").equals(x.getString("name")) && y.optDouble("population", 0) >= 50000) { x = y; break; } }
      la = x.getDouble("latitude"); lo = x.getDouble("longitude"); nom = x.getString("name"); gens = x.optDouble("population", 0);
    } else {
      Location l = trouver(c);
      if (l != null) {
        la = l.getLatitude(); lo = l.getLongitude(); nom = "";
        try { List<Address> a = Geocoder.isPresent() ? new Geocoder(c).getFromLocation(la, lo, 1) : null; if (a != null && !a.isEmpty()) { Address q = a.get(0); nom = q.getLocality() != null ? q.getLocality() : q.getSubAdminArea() != null ? q.getSubAdminArea() : ""; } } catch (IOException | IllegalArgumentException e) { /* le nom manquera */ }
        boolean flou = l.getAccuracy() > 300;
        if ((lieu = proche(t.getJSONArray("stadiums"), la, lo, flou ? .7 : .4)) != null) special = "stade";
        else if ((lieu = proche(t.getJSONArray("stations"), la, lo, flou ? .45 : .25)) != null) special = "gare";
        else if ((lieu = proche(t.getJSONArray("airports"), la, lo, 2)) != null) special = "aeroport";
      } else if (vieux != null) { // la dernière position connue, déjà arrondie
        String[] k = vieux.getString("key").split(","); la = Double.parseDouble(k[0]); lo = Double.parseDouble(k[1]); nom = vieux.getString("place");
        String d = vieux.getString("decor"); if (d.equals("stade") || d.equals("gare") || d.equals("aeroport")) { special = d; lieu = nom; }
      } else throw new SansPosition();
    }
    String key = String.format(Locale.US, "%.2f,%.2f", la, lo), grande = proche(t.getJSONArray("cities"), la, lo, 0);
    String base = vieux != null && key.equals(vieux.optString("key")) && vieux.has("base") ? vieux.getString("base") : null;
    String[] k = key.split(",");
    if (base == null && grande == null) try {
      if (!ecrite && !nom.isEmpty()) { JSONArray r = chercher(nom, langue); for (int i = 0; i < r.length(); i++) { JSONObject y = r.getJSONObject(i); if (km(la, lo, y.getDouble("latitude"), y.getDouble("longitude")) < 20) { gens = y.optDouble("population", 0); break; } } }
      base = decor(Double.parseDouble(k[0]), Double.parseDouble(k[1]), gens);
    } catch (IOException | JSONException e) { android.util.Log.w("MeteoPixel", "décor", e); }
    JSONObject d = demander("https://api.open-meteo.com/v1/forecast?latitude=" + k[0] + "&longitude=" + k[1] + "&hourly=temperature_2m,weather_code,wind_speed_10m&daily=sunrise,sunset&timezone=auto&forecast_days=5&temperature_unit=" + (fahrenheit() ? "fahrenheit" : "celsius"));
    JSONObject h = d.getJSONObject("hourly"), j = d.getJSONObject("daily"), out = new JSONObject();
    out.put("place", special != null ? lieu : nom).put("key", key).put("decor", special != null ? special : grande != null ? grande : base != null ? base : "campagne").put("zone", d.getString("timezone")).put("unit", fahrenheit() ? "F" : "C").put("at", System.currentTimeMillis());
    if (base != null) out.put("base", base);
    JSONArray heures = new JSONArray(), jours = new JSONArray(), ht = h.getJSONArray("time"), jt = j.getJSONArray("time");
    for (int i = 0; i < ht.length(); i++) { if (h.getJSONArray("temperature_2m").isNull(i)) continue; String s = ht.getString(i); heures.put(new JSONObject().put("date", s.substring(0, 10)).put("hour", Integer.parseInt(s.substring(11, 13))).put("temp", h.getJSONArray("temperature_2m").getDouble(i)).put("code", h.getJSONArray("weather_code").optInt(i)).put("wind", h.getJSONArray("wind_speed_10m").optDouble(i, 0))); }
    for (int i = 0; i < jt.length(); i++) jours.put(new JSONObject().put("date", jt.getString(i)).put("rise", j.getJSONArray("sunrise").getString(i)).put("set", j.getJSONArray("sunset").getString(i)));
    out.put("hours", heures).put("days", jours);
    memoire(c).edit().putString(cle(ville), out.toString()).apply();
    return out;
  }

  /** Ce que montre le widget à une heure donnée. */
  static final class Vue {
    String lieu, mot, soleil = "", decor, art, date, heure, unite; int temp, ici, maintenant, sol; double[] temps; int[] heures;
    boolean present() { return ici == maintenant; }
  }
  static double horloge(String s) { return Integer.parseInt(s.substring(11, 13)) + Integer.parseInt(s.substring(14, 16)) / 60.0; }
  static String heure(int h, String l, boolean douze) { return l.equals("fr") ? h + " h" : douze ? (h % 12 == 0 ? 12 : h % 12) + (h < 12 ? " AM" : " PM") : h + ":00"; }
  static String langue(Context c, String choix) { String l = choix.isEmpty() ? c.getResources().getConfiguration().getLocales().get(0).getLanguage() : choix; return tables(c).optJSONObject("say").has(l) ? l : "en"; }
  static String mot(Context c, String langue, String cle) { return tables(c).optJSONObject("say").optJSONObject(langue).optString(cle); }

  static Vue vue(Context c, JSONObject d, String choix, long quand) throws JSONException {
    Vue v = new Vue(); ZonedDateTime n = Instant.ofEpochMilli(System.currentTimeMillis()).atZone(ZoneId.of(d.getString("zone")));
    JSONArray jours = d.getJSONArray("days"), toutes = d.getJSONArray("hours"); JSONObject jour = jours.getJSONObject(jours.length() - 1);
    for (int i = 0; i < jours.length(); i++) if (jours.getJSONObject(i).getString("date").equals(n.toLocalDate().toString())) jour = jours.getJSONObject(i);
    v.date = jour.getString("date"); v.maintenant = n.getHour();
    int voulue = v.maintenant; String[] p = choix.split("\\|"); // date|heure|moment du choix, effacé après 15 minutes
    if (p.length == 3 && p[0].equals(v.date) && quand - Long.parseLong(p[2]) < 900000) voulue = Integer.parseInt(p[1]);
    List<JSONObject> h = new ArrayList<>(); JSONObject at = null;
    for (int i = 0; i < toutes.length(); i++) { JSONObject x = toutes.getJSONObject(i); if (x.getString("date").equals(v.date)) { h.add(x); if (x.getInt("hour") == voulue) at = x; } }
    if (at == null) at = h.get(h.size() - 1);
    v.temps = new double[h.size()]; v.heures = new int[h.size()];
    for (int i = 0; i < h.size(); i++) { v.temps[i] = h.get(i).getDouble("temp"); v.heures[i] = h.get(i).getInt("hour"); }
    v.ici = at.getInt("hour"); v.temp = (int) Math.round(at.getDouble("temp")); v.unite = d.getString("unit"); v.lieu = d.getString("place"); v.decor = d.getString("decor");
    double leve = horloge(jour.getString("rise")), couche = horloge(jour.getString("set")); int code = at.getInt("code");
    String t = code >= 95 ? "storm" : code >= 71 && code <= 77 || code == 85 || code == 86 ? "snow" : code >= 51 ? "rain" : code >= 45 ? "fog" : at.getDouble("wind") >= 40 ? "wind" : code == 3 ? "cloudy" : code >= 1 ? "partly" : "clear";
    String phase = Math.abs(v.ici - leve) <= 1.2 ? "dawn" : Math.abs(v.ici - couche) <= 1.2 ? "dusk" : v.ici > leve && v.ici < couche ? "day" : "night";
    v.mot = t.equals("rain") ? code >= 80 ? "showers" : code <= 57 ? "drizzle" : code == 65 ? "heavy" : "rain" : t.equals("fog") ? phase.equals("dawn") ? "mist" : "fog" : t.equals("clear") ? phase.equals("night") ? "night" : "sunny" : t;
    double x = v.ici + .5, jourLong = couche - leve;
    int type = (int) (Math.round(x >= leve && x <= couche ? 6 + (x - leve) / jourLong * 14 : 20 + (x - couche + 24) % 24 / (24 - jourLong) * 10) % 24);
    v.art = t + "-" + type; v.sol = android.graphics.Color.parseColor("#" + tables(c).getJSONObject("dark").getJSONArray(t).getString(type));
    v.soleil = v.ici == (int) Math.floor(couche) ? "set" : v.ici == (int) Math.floor(leve) ? "rise" : "";
    v.heure = v.soleil.isEmpty() ? "" : jour.getString(v.soleil).substring(11, 16);
    return v;
  }
  static boolean douze(Context c) { return !DateFormat.is24HourFormat(c); }
}
