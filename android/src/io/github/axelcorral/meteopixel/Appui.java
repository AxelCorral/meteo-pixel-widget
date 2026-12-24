package io.github.axelcorral.meteopixel;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import org.json.JSONObject;

/** Les flèches, et le réveil de chaque heure. Un appui ne touche pas au réseau, sauf pour un paysage pas encore vu. */
public class Appui extends BroadcastReceiver {
  @Override public void onReceive(Context c, Intent i) {
    String quoi = i.getAction() == null ? "" : i.getAction(); PendingResult p = goAsync();
    Affichage.FILE.execute(() -> { try {
      if (quoi.equals("heure")) { Affichage.dessinerTout(c); if (!Affichage.tous(c).isEmpty()) Affichage.programmer(c, false); return; }
      if (quoi.equals("retour")) { Affichage.dessinerTout(c); return; }
      int id = Integer.parseInt(i.getData().getSchemeSpecificPart()); JSONObject d = Meteo.connu(c, Affichage.reglage(c, "ville", id)); if (d == null) return;
      long t = System.currentTimeMillis(); Meteo.Vue v = Meteo.vue(c, d, Meteo.memoire(c).getString("choix_" + id, ""), t); int h = v.ici;
      if (quoi.equals("maintenant")) h = v.maintenant; else { h += quoi.equals("avant") ? -1 : 1; h = Peintre.petit(Affichage.taille(c, id)[0]) ? (h + 24) % 24 : Math.max(0, Math.min(23, h)); }
      Meteo.memoire(c).edit().putString("choix_" + id, h == v.maintenant ? "" : v.date + "|" + h + "|" + t).apply();
      Affichage.dessiner(c, id); if (h != v.maintenant) Affichage.reveil(c, "retour", t + 901000);
    } catch (Exception e) { android.util.Log.e("MeteoPixel", "appui", e); } finally { p.finish(); } });
  }
}
