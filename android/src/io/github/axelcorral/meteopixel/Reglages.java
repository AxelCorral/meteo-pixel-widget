package io.github.axelcorral.meteopixel;

import android.Manifest;
import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.ArrayAdapter;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.Spinner;
import android.widget.TextView;
import org.json.JSONObject;

/** L'écran de l'app : ville, langue et aperçu. Ouvert depuis un widget, il règle ce widget ; sinon, tous. */
public class Reglages extends Activity {
  static final String[] LANGUES = {"", "fr", "en", "es", "de", "it", "pt"};
  int id; EditText ville; Spinner langue; TextView etat; ImageView apercu;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b); setContentView(R.layout.reglages);
    id = getIntent().getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, 0);
    if (id != 0) setResult(RESULT_OK, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)); // même fermé tout de suite, le widget est posé
    ville = findViewById(R.id.ville); langue = findViewById(R.id.langue); etat = findViewById(R.id.etat); apercu = findViewById(R.id.apercu);
    ArrayAdapter<String> a = new ArrayAdapter<>(this, android.R.layout.simple_spinner_item, new String[] {getString(R.string.auto), "Français", "English", "Español", "Deutsch", "Italiano", "Português"}); a.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item); langue.setAdapter(a);
    if (b == null) { ville.setText(Affichage.reglage(this, "ville", id)); String l = Affichage.reglage(this, "langue", id); for (int i = 0; i < LANGUES.length; i++) if (LANGUES[i].equals(l)) langue.setSelection(i); }
    findViewById(R.id.valider).setOnClickListener(v -> valider());
    ville.setOnEditorActionListener((v, k, e) -> { valider(); return true; });
    findViewById(R.id.toujours).setOnClickListener(v -> { if (Build.VERSION.SDK_INT >= 29) requestPermissions(new String[] {Manifest.permission.ACCESS_BACKGROUND_LOCATION}, 2); });
    findViewById(R.id.ajouter).setVisibility(id == 0 ? View.VISIBLE : View.GONE);
    poser(R.id.petit, Petit.class); poser(R.id.moyen, Moyen.class); poser(R.id.grand, Grand.class);
    montrer();
    if (b == null && lieu().isEmpty() && !Meteo.position(this)) demanderPosition();
  }
  @Override protected void onResume() { super.onResume(); suivi(); charger(); } // au retour dans l'app aussi, le lieu et la météo sont à jour
  String lieu() { return Affichage.reglage(this, "ville", id).trim(); }
  void suivi() { findViewById(R.id.suivi).setVisibility(lieu().isEmpty() && Meteo.position(this) && !Meteo.partout(this) ? View.VISIBLE : View.GONE); }

  void poser(int bouton, Class<?> taille) {
    findViewById(bouton).setOnClickListener(v -> { AppWidgetManager m = AppWidgetManager.getInstance(this); if (!m.isRequestPinAppWidgetSupported() || !m.requestPinAppWidget(new ComponentName(this, taille), null, null)) etat.setText(R.string.ajouter_main); });
  }

  void valider() {
    String v = ville.getText().toString().trim(), l = LANGUES[langue.getSelectedItemPosition()]; SharedPreferences.Editor e = Meteo.memoire(this).edit();
    if (id == 0) { e.putString("ville", v).putString("langue", l); for (int i : Affichage.tous(this)) e.remove("ville_" + i).remove("langue_" + i); } else e.putString("ville_" + id, v).putString("langue_" + id, l);
    e.apply(); ville.clearFocus(); getSystemService(android.view.inputmethod.InputMethodManager.class).hideSoftInputFromWindow(ville.getWindowToken(), 0);
    if (v.isEmpty() && !Meteo.position(this)) demanderPosition(); else charger();
    suivi();
  }
  void demanderPosition() { requestPermissions(new String[] {Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, 1); }
  @Override public void onRequestPermissionsResult(int n, String[] p, int[] r) { suivi(); } // la suite se fait dans onResume

  void charger() {
    String v = lieu();
    if (v.isEmpty() && !Meteo.position(this) && Meteo.connu(this, v) == null) etat.setText(R.string.choisir); else etat.setText(R.string.charge);
    Affichage.RESEAU.execute(() -> {
      Exception e = Affichage.recharger(this, v); Affichage.dessinerTout(this); if (!Affichage.tous(this).isEmpty()) Affichage.programmer(this, id != 0);
      runOnUiThread(() -> { if (!v.equals(lieu())) return; etat.setText(e == null ? R.string.pret : e instanceof Meteo.Introuvable ? R.string.introuvable : e instanceof Meteo.SansPosition ? (Meteo.position(this) ? R.string.perdu : R.string.choisir) : R.string.erreur); montrer(); });
    });
  }
  void montrer() {
    String v = lieu(), l = Affichage.reglage(this, "langue", id); float w = Math.min(420, getResources().getConfiguration().screenWidthDp - 40), h = w * 358 / 342;
    Affichage.FILE.execute(() -> { Bitmap b; try { JSONObject d = Meteo.connu(this, v); b = d == null ? Peintre.message(this, w, h * .4f, getString(R.string.app)) : Peintre.widget(this, w, h, Meteo.vue(this, d, "", 0), l); } catch (Exception e) { android.util.Log.e("MeteoPixel", "aperçu", e); return; } runOnUiThread(() -> apercu.setImageBitmap(b)); });
  }
}
