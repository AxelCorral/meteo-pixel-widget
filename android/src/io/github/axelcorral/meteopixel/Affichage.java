package io.github.axelcorral.meteopixel;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONObject;

/** Réglages de chaque widget, dessin sur l'écran d'accueil et réveils. */
final class Affichage {
  /** FILE dessine, RESEAU cherche la météo : une flèche n'attend jamais une connexion lente. */
  static final ExecutorService FILE = Executors.newSingleThreadExecutor(), RESEAU = Executors.newSingleThreadExecutor();
  static final Class<?>[] TAILLES = {Moyen.class, Grand.class, Petit.class};

  static String reglage(Context c, String quoi, int id) { SharedPreferences m = Meteo.memoire(c); return m.getString(quoi + "_" + id, m.getString(quoi, "")); }
  static Set<Integer> tous(Context c) { Set<Integer> s = new LinkedHashSet<>(); for (Class<?> k : TAILLES) for (int i : AppWidgetManager.getInstance(c).getAppWidgetIds(new ComponentName(c, k))) s.add(i); return s; }

  static float[] taille(Context c, int id) {
    AppWidgetManager m = AppWidgetManager.getInstance(c); Bundle o = m.getAppWidgetOptions(id); boolean couche = c.getResources().getConfiguration().orientation == Configuration.ORIENTATION_LANDSCAPE;
    float w = o.getInt(couche ? AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH : AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH), h = o.getInt(couche ? AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT : AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
    if (w < 60 || h < 60) { String k = m.getAppWidgetInfo(id) == null ? "" : m.getAppWidgetInfo(id).provider.getClassName(); w = k.endsWith("Petit") ? 162 : 342; h = k.endsWith("Grand") ? 358 : 162; }
    return new float[] {w, h};
  }
  static PendingIntent bouton(Context c, int id, String quoi) { return PendingIntent.getBroadcast(c, 0, new Intent(c, Appui.class).setAction(quoi).setData(Uri.parse("widget:" + id)), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }

  static void dessiner(Context c, int id) {
    try {
      float[] t = taille(c, id); String ville = reglage(c, "ville", id), langue = reglage(c, "langue", id); JSONObject d = Meteo.connu(c, ville);
      RemoteViews r = new RemoteViews(c.getPackageName(), R.layout.widget); Bitmap b;
      if (d == null) {
        String e = Meteo.memoire(c).getString("souci_" + Meteo.cle(ville), "");
        b = Peintre.message(c, t[0], t[1], e.equals("ville") ? c.getString(R.string.introuvable) : e.equals("position") ? c.getString(Meteo.position(c) ? R.string.perdu : R.string.choisir) : c.getString(R.string.charge)); r.setViewVisibility(R.id.boutons, View.GONE);
      } else {
        Meteo.Vue v = Meteo.vue(c, d, Meteo.memoire(c).getString("choix_" + id, ""), System.currentTimeMillis()); b = Peintre.widget(c, t[0], t[1], v, langue);
        r.setViewVisibility(R.id.boutons, View.VISIBLE); r.setViewVisibility(R.id.avant, Peintre.petit(t[0]) ? View.GONE : View.VISIBLE);
        r.setOnClickPendingIntent(R.id.avant, bouton(c, id, "avant")); r.setOnClickPendingIntent(R.id.maintenant, bouton(c, id, "maintenant")); r.setOnClickPendingIntent(R.id.apres, bouton(c, id, "apres"));
        String l = Meteo.langue(c, langue); r.setContentDescription(R.id.image, v.lieu + ", " + v.temp + "°" + v.unite + ", " + Meteo.mot(c, l, v.mot) + ", " + Meteo.heure(v.ici, l, Meteo.douze(c)));
      }
      r.setImageViewBitmap(R.id.image, b);
      r.setOnClickPendingIntent(R.id.image, PendingIntent.getActivity(c, 0, new Intent(c, Reglages.class).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id).setData(Uri.parse("reglages:" + id)), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
      AppWidgetManager.getInstance(c).updateAppWidget(id, r);
    } catch (Exception e) { android.util.Log.e("MeteoPixel", "dessin " + id, e); }
  }
  static void dessinerTout(Context c) { for (int id : tous(c)) dessiner(c, id); }

  /** Recharge la météo de chaque lieu affiché. Vrai si tout a réussi. */
  static boolean recharger(Context c) {
    Set<String> villes = new LinkedHashSet<>(); for (int id : tous(c)) villes.add(reglage(c, "ville", id).trim()); boolean ok = true;
    for (String v : villes) ok &= recharger(c, v) == null;
    dessinerTout(c); return ok;
  }
  static Exception recharger(Context c, String ville) {
    String s = "souci_" + Meteo.cle(ville);
    try { Meteo.actualiser(c, ville); Meteo.memoire(c).edit().remove(s).apply(); return null; }
    catch (Meteo.Introuvable e) { Meteo.memoire(c).edit().putString(s, "ville").apply(); return e; }
    catch (Meteo.SansPosition e) { Meteo.memoire(c).edit().putString(s, "position").apply(); return e; }
    catch (Exception e) { android.util.Log.w("MeteoPixel", "météo", e); return e; }
  }

  static void programmer(Context c, boolean toutDeSuite) {
    JobScheduler j = c.getSystemService(JobScheduler.class); ComponentName s = new ComponentName(c, Recharge.class);
    if (j.getPendingJob(1) == null) j.schedule(new JobInfo.Builder(1, s).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(3600000).build());
    if (toutDeSuite) j.schedule(new JobInfo.Builder(2, s).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).build());
    reveil(c, "heure", (System.currentTimeMillis() / 3600000 + 1) * 3600000 + 5000); // l'heure change : on redessine
  }
  static void reveil(Context c, String quoi, long quand) { c.getSystemService(AlarmManager.class).set(AlarmManager.RTC, quand, PendingIntent.getBroadcast(c, 0, new Intent(c, Appui.class).setAction(quoi), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)); }
  static void arreter(Context c) { if (tous(c).isEmpty()) c.getSystemService(JobScheduler.class).cancelAll(); }
}
