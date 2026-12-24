package io.github.axelcorral.meteopixel;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.os.Build;
import android.text.TextPaint;
import android.text.TextUtils;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Dessine tout le widget dans une image. Les distances sont en dp ; e = pixels par dp. */
final class Peintre {
  static final int CREME = 0xFFFFF3D6;
  static final Typeface GRAS = Typeface.create("sans-serif-medium", Typeface.NORMAL), FIN = Typeface.create("sans-serif", Typeface.NORMAL);
  final Context c; final float W, H, e; final Canvas t; final Bitmap image; final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);

  Peintre(Context c, float w, float h) {
    this.c = c; W = w; H = h;
    float d = c.getResources().getDisplayMetrics().density, trop = (float) Math.sqrt(6e6 / (w * d * h * d * 4)) ;
    e = Math.min(3.5f, trop < 1 ? d * trop : d);
    image = Bitmap.createBitmap(Math.max(1, Math.round(w * e)), Math.max(1, Math.round(h * e)), Bitmap.Config.ARGB_8888);
    t = new Canvas(image);
    float r = 20; if (Build.VERSION.SDK_INT >= 31) r = c.getResources().getDimension(android.R.dimen.system_app_widget_background_radius) / d;
    Path coins = new Path(); coins.addRoundRect(new RectF(0, 0, image.getWidth(), image.getHeight()), r * e, r * e, Path.Direction.CW);
    t.clipPath(coins); t.scale(e, e);
  }
  static boolean petit(float w) { return w < 200; }
  static boolean grand(float w, float h) { return !petit(w) && h >= 220; }

  void boite(float x, float y, float w, float h, int couleur) { p.setColor(couleur); p.setShader(null); p.setStyle(Paint.Style.FILL); p.setAntiAlias(false); t.drawRect(x, y, x + w, y + h, p); p.setAntiAlias(true); }
  static int voile(int couleur, float a) { return Color.argb(Math.round(a * 255), Color.red(couleur), Color.green(couleur), Color.blue(couleur)); }
  void ecrire(String s, float x, float haut, float large, float taille, boolean gras, Paint.Align cote) {
    TextPaint q = new TextPaint(Paint.ANTI_ALIAS_FLAG); q.setTypeface(gras ? GRAS : FIN); q.setColor(CREME); float f = taille; q.setTextSize(f);
    while (f > taille * .7f && q.measureText(s) > large) q.setTextSize(f -= .5f);
    s = TextUtils.ellipsize(s, q, large, TextUtils.TruncateAt.END).toString(); q.setTextAlign(cote);
    t.drawText(s, cote == Paint.Align.CENTER ? x + large / 2 : x, haut + taille, q);
  }
  float net(float n) { return Math.round(n * e) / e; }

  /** Les grands chiffres, en traits arrondis sur une grille, avec un contour sombre. */
  float chiffres(String s, float x, float y, float hauteur, float place, boolean droite, int sol) throws JSONException {
    JSONObject g = Meteo.tables(c).getJSONObject("glyphs"); int cols = 2, rangs = 21;
    for (char k : s.toCharArray()) cols += g.getJSONArray(String.valueOf(k)).getInt(0) + 1;
    boolean[] on = new boolean[cols * rangs]; int gauche = 0;
    for (char k : s.toCharArray()) {
      JSONArray a = g.getJSONArray(String.valueOf(k)); int large = a.getInt(0); double r = k == '°' ? .8 : k == 'C' || k == 'F' ? 1.05 : 1.6;
      for (int n = 1; n < a.length(); n++) { JSONArray q = a.getJSONArray(n);
        for (int i = 1; i < q.length(); i++) {
          double ax = q.getJSONArray(i - 1).getDouble(0), ay = q.getJSONArray(i - 1).getDouble(1), dx = q.getJSONArray(i).getDouble(0) - ax, dy = q.getJSONArray(i).getDouble(1) - ay;
          for (int yy = 0; yy < 19; yy++) for (int xx = 0; xx < large; xx++) { double px = xx + .5 - ax, py = yy + .5 - ay, m = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy))); if (Math.hypot(px - m * dx, py - m * dy) <= r) on[(yy + 1) * cols + gauche + xx + 1] = true; }
        } }
      gauche += large + 1;
    }
    float cell = Math.min(hauteur / rangs, place / cols), debut = droite ? x - cell * cols : x;
    for (int j = 0; j < rangs; j++) for (int i = 0; i < cols; i++) {
      boolean plein = on[j * cols + i], bord = false;
      if (!plein) for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) if (j + b >= 0 && j + b < rangs && i + a >= 0 && i + a < cols && on[(j + b) * cols + i + a]) bord = true;
      if (plein || bord) { float x0 = net(debut + i * cell), y0 = net(y + j * cell); boite(x0, y0, net(debut + (i + 1) * cell) - x0, net(y + (j + 1) * cell) - y0, plein ? CREME : voile(sol, .7f)); }
    }
    return cell * cols;
  }
  void courbe(Meteo.Vue v, float x, float y, float w, float h) {
    double bas = 1e9, haut = -1e9; for (double a : v.temps) { bas = Math.min(bas, a); haut = Math.max(haut, a); } bas -= 3;
    float un = w / v.temps.length;
    for (int i = 0; i < v.temps.length; i++) { float x0 = net(x + (i + .15f) * un), y0 = net(y + h - (float) ((v.temps[i] - bas) / (haut - bas)) * h); boite(x0, y0, net(x + (i + .85f) * un) - x0, net(y + h) - y0, v.heures[i] == v.ici ? CREME : voile(CREME, .35f)); }
  }
  void fleche(float x, float y, float w, boolean avant, boolean libre) {
    p.setShader(null); p.setStyle(Paint.Style.FILL); p.setColor(voile(CREME, libre ? .17f : .07f)); t.drawRoundRect(x, y, x + w, y + 36, 18, 18, p);
    p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(2.4f); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(voile(CREME, libre ? 1 : .4f));
    float m = x + w / 2, s = avant ? 3 : -3; Path q = new Path(); q.moveTo(m + s, y + 12); q.lineTo(m - s, y + 18); q.lineTo(m + s, y + 24); t.drawPath(q, p); p.setStyle(Paint.Style.FILL);
  }

  static Bitmap paysage(Context c, String nom) {
    File dossier = new File(c.getFilesDir(), "paysages"), f = new File(dossier, nom.replace('/', '-')); dossier.mkdirs();
    Bitmap b = f.exists() ? BitmapFactory.decodeFile(f.getPath()) : null;
    if (b != null) return b;
    try {
      byte[] o = Meteo.charger(Meteo.ART + nom); b = BitmapFactory.decodeByteArray(o, 0, o.length);
      if (b == null) return null;
      File[] vieux = dossier.listFiles(); if (vieux != null && vieux.length > 200) for (File x : vieux) x.delete();
      File neuf = File.createTempFile("paysage", null, c.getCacheDir()); try (FileOutputStream s = new FileOutputStream(neuf)) { s.write(o); } neuf.renameTo(f);
    } catch (IOException x) { android.util.Log.w("MeteoPixel", "paysage", x); }
    return b;
  }

  /** Sans connexion : le paysage déjà gardé le plus proche, même temps d'abord, puis même heure. */
  Bitmap voisin(String debut, String art) {
    File[] tous = new File(c.getFilesDir(), "paysages").listFiles(); if (tous == null) return null;
    String[] a = art.split("-"); File mieux = null; int loin = 999;
    for (File x : tous) if (x.getName().startsWith(debut)) {
      String[] b = x.getName().substring(debut.length()).replace(".png", "").split("-"); int d = Math.abs(Integer.parseInt(a[1]) - Integer.parseInt(b[1])); d = Math.min(d, 24 - d) * 2 + (a[0].equals(b[0]) ? 0 : 5);
      if (d < loin) { loin = d; mieux = x; }
    }
    return mieux == null ? null : BitmapFactory.decodeFile(mieux.getPath());
  }

  /** L'image couvre le haut ; son premier plan sombre commence à « plancher », le reste du widget le prolonge. */
  void fond(Meteo.Vue v, float panneau) {
    float libre = H - panneau, forme = W / libre; char f = petit(W) ? 's' : Math.abs(Math.log(forme / (342f / 108))) < Math.abs(Math.log(forme / (342f / 236))) ? 'm' : 'l';
    float iw = f == 's' ? 162 : 342, ih = f == 'l' ? 358 : 162, plancher = f == 'l' ? 236 : 108;
    boite(0, 0, W, H, v.sol);
    Bitmap b = paysage(c, v.decor + "/" + f + "-" + v.art + ".png");
    if (b == null) b = voisin(v.decor + "-" + f + "-", v.art);
    if (b != null) { float k = Math.max(W / iw, libre / plancher), x = (W - iw * k) / 2, y = libre - plancher * k; p.setColor(Color.BLACK); p.setShader(null); t.drawBitmap(b, null, new RectF(x, y, x + iw * k, y + ih * k), p); }
    boite(0, libre, W, panneau, v.sol);
  }

  static Bitmap widget(Context c, float w, float h, Meteo.Vue v, String choix) throws JSONException {
    Peintre q = new Peintre(c, w, h); String l = Meteo.langue(c, choix); boolean douze = Meteo.douze(c);
    String lieu = v.lieu.isEmpty() ? Meteo.mot(c, l, "here") : v.lieu, mot = Meteo.mot(c, l, v.mot), heure = Meteo.heure(v.ici, l, douze), temp = v.temp + "°" + v.unite;
    if (petit(w)) {
      q.fond(v, 54); q.chiffres(temp, 16, 16, 42, w - 32, false, v.sol);
      q.ecrire(v.present() ? lieu : heure, 16, h - 52, w - 76, 14, true, Paint.Align.LEFT); q.ecrire(mot, 16, h - 34, w - 76, 13, false, Paint.Align.LEFT);
      q.fleche(w - 54, h - 52, 40, false, true); return q.image;
    }
    boolean grand = grand(w, h); q.fond(v, grand ? 122 : 54);
    q.p.setShader(new LinearGradient(0, 0, 0, 108, voile(v.sol, .6f), voile(v.sol, 0), Shader.TileMode.CLAMP)); q.t.drawRect(0, 0, w, 108, q.p); q.p.setShader(null);
    float large = q.chiffres(temp, w - 20, 20, grand ? 54 : 42, w * .5f, true, v.sol), place = w - 52 - large;
    String soleil = v.soleil; if (!soleil.isEmpty()) { int hh = Integer.parseInt(v.heure.substring(0, 2)); soleil = Meteo.mot(c, l, soleil) + " " + (!l.equals("fr") && douze ? (hh % 12 == 0 ? 12 : hh % 12) + v.heure.substring(2) + (hh < 12 ? " AM" : " PM") : v.heure); }
    q.ecrire(lieu, 20, 20, place, grand ? 20 : 17, true, Paint.Align.LEFT); q.ecrire(soleil.isEmpty() ? mot : soleil, 20, grand ? 50 : 44, place, 15, false, Paint.Align.LEFT);
    String milieu = v.present() ? heure : heure + (new Paint().hasGlyph("↺") ? " ↺" : "");
    q.fleche(16, h - 52, 52, true, v.ici > 0); q.fleche(w - 68, h - 52, 52, false, v.ici < 23);
    if (grand) {
      q.courbe(v, 20, h - 112, w - 40, 34);
      for (int i = 0; i < 4; i++) q.ecrire(Meteo.heure(i * 6, l, douze), 20 + i * (w - 40) / 4, h - 75, (w - 40) / 4, 13, false, Paint.Align.LEFT);
      q.ecrire(milieu, 76, h - 44, w - 152, 15, true, Paint.Align.CENTER);
    } else { boolean barres = w >= 260; q.ecrire(milieu, 74, h - 44, barres ? 62 : w - 148, 15, true, Paint.Align.CENTER); if (barres) q.courbe(v, 144, h - 48, w - 222, 28); }
    return q.image;
  }
  static Bitmap message(Context c, float w, float h, String s) {
    Peintre q = new Peintre(c, w, h); q.boite(0, 0, w, h, 0xFF071226); TextPaint f = new TextPaint(Paint.ANTI_ALIAS_FLAG); f.setColor(CREME); f.setTypeface(GRAS); f.setTextSize(15);
    android.text.StaticLayout l = android.text.StaticLayout.Builder.obtain(s, 0, s.length(), f, (int) w - 32).setAlignment(android.text.Layout.Alignment.ALIGN_CENTER).build();
    q.t.translate(16, (h - l.getHeight()) / 2); l.draw(q.t); return q.image;
  }
}
