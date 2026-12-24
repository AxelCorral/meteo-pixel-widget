package io.github.axelcorral.meteopixel;

import android.app.job.JobParameters;
import android.app.job.JobService;

public class Recharge extends JobService {
  @Override public boolean onStartJob(JobParameters p) { Affichage.RESEAU.execute(() -> { boolean ok = Affichage.recharger(this); jobFinished(p, !ok && p.getJobId() == 2 && Affichage.tous(this).stream().anyMatch(id -> Meteo.memoire(this).getString("souci_" + Meteo.cle(Affichage.reglage(this, "ville", id)), "").isEmpty())); }); return true; }
  @Override public boolean onStopJob(JobParameters p) { return true; }
}
