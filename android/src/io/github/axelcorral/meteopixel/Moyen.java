package io.github.axelcorral.meteopixel;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;

/** Le widget. Petit et Grand sont le même, avec une autre taille de départ. */
public class Moyen extends AppWidgetProvider {
  private void fond(Runnable r) { PendingResult p = goAsync(); Affichage.FILE.execute(() -> { try { r.run(); } finally { p.finish(); } }); }
  @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Affichage.programmer(c, true); fond(() -> { for (int id : ids) Affichage.dessiner(c, id); }); }
  @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) { fond(() -> Affichage.dessiner(c, id)); }
  @Override public void onDeleted(Context c, int[] ids) { SharedPreferences.Editor e = Meteo.memoire(c).edit(); for (int id : ids) e.remove("ville_" + id).remove("langue_" + id).remove("choix_" + id); e.apply(); }
  @Override public void onDisabled(Context c) { Affichage.arreter(c); }
}
