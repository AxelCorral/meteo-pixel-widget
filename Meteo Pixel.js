// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: cloud-sun;

// Météo pixel pour Scriptable : https://github.com/AxelCorral/meteo-pixel-widget
// Ville et langue : maintenir le widget, « Modifier le widget », champ « Parameter ». Exemples : Tokyo — en — Tokyo, en

const Dots = o => o; // la grille des grands chiffres, dessinée plus bas
// Les paysages (images/scene.mjs) sont des images préparées : 10 décors x 3 formats x 8 ciels x 24 heures
const ART = "https://widget-meteo-pixel.vercel.app/v2/";
const CREAM = "#FFF3D6";
// couleur du premier plan de chaque image, pour que le bandeau la prolonge
const DARK = Object.fromEntries(Object.entries({"clear": "071226 081227 081328 091329 0a142a 141a36 1f2444 202f4c 193650 113550 0c3450 0b3350 0b3250 0a3150 0b3250 0d3450 0e3550 15344d 202e43 291a2e 22152e 131739 0a1430 08132b",
  "partly": "071226 081227 081328 091329 0a142a 141a36 1f2444 202f4c 193650 113550 0c3450 0b3350 0b3250 0a3150 0b3250 0d3450 0e3550 15344d 202e43 291a2e 22152e 131739 0a1430 08132b",
  "cloudy": "0c1a2c 0c1a2d 0d1b2d 0e1b2e 0e1b2f 162038 1d2a40 1c3041 1b313f 1a313f 19313f 19303f 19303f 19303f 19303f 19313f 1a313f 1a313e 1c303d 222937 202536 151f3a 0e1c33 0d1b30",
  "fog": "111f30 121f31 121f32 132032 142033 1b253c 263247 2b3b4b 2d3f4b 2c3f4b 2c3f4b 2c3f4b 2c3f4b 2c3f4b 2c3f4b 2c3f4b 2c3f4b 2d3f4a 2d3e49 2f3442 2b2f3f 1c253f 142138 122034",
  "rain": "091728 0a1728 0a1729 0b182a 0b182a 131d33 172337 142533 11242e 10232e 10232e 10232e 10232e 10232e 10232e 10232e 10242e 10232e 11232d 19202c 191d2c 121b34 0b182f 0a182b",
  "storm": "081324 081424 091425 091426 0a1526 11192f 141d30 0f1c28 0b1720 0a1720 0a1720 0a1720 0a1720 0a1720 0a1720 0a1720 0a1720 0b1720 0b1720 131722 141624 10172f 0a152b 091427",
  "snow": "0d1b2f 0d1b30 0e1c30 0e1c31 0f1c32 17213b 1e2b45 1e3148 1d3247 1c3247 1c3247 1c3247 1c3247 1c3247 1c3247 1c3247 1c3247 1c3247 1d3246 232b3f 21273d 17213e 0f1d36 0e1c33",
  "wind": "071226 081227 081328 091329 0a142a 141a36 1f2444 202f4c 193650 113550 0c3450 0b3350 0b3250 0a3150 0b3250 0d3450 0e3550 15344d 202e43 291a2e 22152e 131739 0a1430 08132b"}).map(([k, s]) => [k, s.split(" ")]));

const condOf = (code, wind) => code >= 95 ? "storm" : (code >= 71 && code <= 77) || code === 85 || code === 86 ? "snow" : code >= 51 ? "rain" : code >= 45 ? "fog" : wind >= 40 ? "wind" : code === 3 ? "cloudy" : code >= 1 ? "partly" : "clear";
const phaseOf = (h, rise, set) => (Math.abs(h - rise) <= 1.2 ? "dawn" : Math.abs(h - set) <= 1.2 ? "dusk" : h > rise && h < set ? "day" : "night");
// L'heure réelle, ramenée sur la journée type des images : lever à 6, coucher à 20
const look = (hour, rise, set) => { const h = hour + 0.5, len = set - rise; return Math.round(h >= rise && h <= set ? 6 + ((h - rise) / len) * 14 : 20 + (((h - set + 24) % 24) / (24 - len)) * 10) % 24; };

// Le temps qu'il fait, en clé de SAY
const wordOf = (code, cond, phase) => cond === "rain" ? (code >= 80 ? "showers" : code <= 57 ? "drizzle" : code === 65 ? "heavy" : "rain") : cond === "fog" ? (phase === "dawn" ? "mist" : "fog") : cond === "clear" ? (phase === "night" ? "night" : "sunny") : cond;
const KEYS = "storm snow rain showers drizzle heavy fog mist wind cloudy partly night sunny rise set today days missing loading refresh here weather".split(" ");
const SAY = Object.fromEntries(Object.entries({
  fr: "Orage|Neige|Pluie|Averses|Bruine|Forte pluie|Brouillard|Brume|Venteux|Couvert|Éclaircies|Nuit claire|Ensoleillé|Lever|Coucher|Auj.|Prochains jours|Ville introuvable|Météo en route|Actualiser|Ma position|Météo",
  en: "Storm|Snow|Rain|Showers|Drizzle|Heavy rain|Fog|Mist|Windy|Overcast|Partly cloudy|Clear night|Sunny|Sunrise|Sunset|Today|Next days|City not found|Weather on its way|Refresh|My location|Weather",
  es: "Tormenta|Nieve|Lluvia|Chubascos|Llovizna|Lluvia fuerte|Niebla|Bruma|Ventoso|Cubierto|Intervalos|Despejado|Soleado|Amanece|Anochece|Hoy|Próximos días|Ciudad no encontrada|Cargando|Actualizar|Mi ubicación|Tiempo",
  de: "Gewitter|Schnee|Regen|Schauer|Nieselregen|Starkregen|Nebel|Dunst|Windig|Bedeckt|Wolkig|Klare Nacht|Sonnig|Aufgang|Untergang|Heute|Nächste Tage|Ort nicht gefunden|Wetter lädt|Neu laden|Mein Standort|Wetter",
  it: "Temporale|Neve|Pioggia|Rovesci|Pioviggine|Pioggia forte|Nebbia|Foschia|Ventoso|Coperto|Variabile|Notte serena|Soleggiato|Alba|Tramonto|Oggi|Prossimi giorni|Città non trovata|Caricamento|Aggiorna|La mia posizione|Meteo",
  pt: "Trovoada|Neve|Chuva|Aguaceiros|Chuvisco|Chuva forte|Nevoeiro|Neblina|Ventoso|Encoberto|Parcial|Noite limpa|Sol|Nascer|Pôr do sol|Hoje|Próximos dias|Cidade não encontrada|A carregar|Atualizar|A minha posição|Tempo",
}).map(([k, t]) => [k, Object.fromEntries(t.split("|").map((w, i) => [KEYS[i], w]))]));
const LANGS = { "Français": "fr", "English": "en", "Español": "es", "Deutsch": "de", "Italiano": "it", "Português": "pt" };
// Langue choisie dans Modifier le widget, sinon celle de l'iPhone, sinon l'anglais
const langOf = ctx => { const own = (ctx.locale || "fr").slice(0, 2).toLowerCase(); return LANGS[settingsOf(ctx).option] ?? (SAY[own] ? own : "en"); };
const hourOf = (h, ctx) => (langOf(ctx) === "fr" ? h + " h" : ctx.units.hours === 12 ? (h % 12 || 12) + (h < 12 ? " AM" : " PM") : h + ":00");
const timeOf = (iso, ctx) => { const h = +iso.slice(11, 13), m = iso.slice(13, 16); return langOf(ctx) !== "fr" && ctx.units.hours === 12 ? (h % 12 || 12) + m + (h < 12 ? " AM" : " PM") : iso.slice(11, 16); };

// Grands chiffres : des traits arrondis de 3 cellules, dessinés sur une grille fine, avec un contour sombre qui les détache du soleil et des nuages
const SIX = [[8.5, 2], [6, 1.5], [4, 2.5], [1.5, 7], [1.5, 14.5], [4, 17.5], [7, 17.5], [9.5, 14.5], [9.5, 11.5], [7, 8.5], [4, 8.5], [1.5, 11]];
const GLYPHS = {
  0: [11, [[4, 1.5], [7, 1.5], [9.5, 4.5], [9.5, 14.5], [7, 17.5], [4, 17.5], [1.5, 14.5], [1.5, 4.5], [4, 1.5]]],
  1: [10, [[2, 4.5], [5, 1.5], [5, 17.5]], [[1.5, 17.5], [8.5, 17.5]]],
  2: [11, [[1.5, 5], [4, 1.5], [7, 1.5], [9.5, 4.5], [9.5, 7], [1.5, 15.5], [1.5, 17.5], [9.5, 17.5]]],
  3: [11, [[1.5, 4], [4, 1.5], [7, 1.5], [9.5, 4], [9.5, 6.5], [7, 9], [4.5, 9]], [[7, 9], [9.5, 11.5], [9.5, 15], [7, 17.5], [4, 17.5], [1.5, 15]]],
  4: [11, [[7.5, 17.5], [7.5, 1.5], [1.5, 11], [1.5, 13], [9.5, 13]]],
  5: [11, [[9, 1.5], [2, 1.5], [2, 8], [6.5, 8], [9.5, 10.5], [9.5, 14.5], [7, 17.5], [4, 17.5], [1.5, 15]]],
  6: [11, SIX],
  7: [11, [[1.5, 1.5], [9.5, 1.5], [9.5, 4], [4.5, 17.5]]],
  8: [11, [[4, 1.5], [7, 1.5], [9.5, 4], [9.5, 6.5], [7, 9], [4, 9], [1.5, 6.5], [1.5, 4], [4, 1.5]], [[4, 9], [1.5, 11.5], [1.5, 15], [4, 17.5], [7, 17.5], [9.5, 15], [9.5, 11.5], [7, 9]]],
  9: [11, SIX.map(([x, y]) => [11 - x, 19 - y])],
  "-": [8, [[1.5, 9.5], [6.5, 9.5]]],
  "°": [7, [[2.5, 1], [4.5, 1], [6, 2.5], [6, 4.5], [4.5, 6], [2.5, 6], [1, 4.5], [1, 2.5], [2.5, 1]]],
  C: [7, [[6, 2.5], [4.5, 1], [2.5, 1], [1, 2.5], [1, 7.5], [2.5, 9], [4.5, 9], [6, 7.5]]],
  F: [7, [[6, 1], [1, 1], [1, 9.4]], [[1, 5], [5, 5]]],
};
const bigNumber = (text, height, ground) => {
  const rows = 21, list = [...text].map(c => [...GLYPHS[c], c === "°" ? 0.8 : "CF".includes(c) ? 1.05 : 1.6]), cols = list.reduce((n, g) => n + g[0] + 1, 2), on = new Set();
  let left = 0;
  for (const g of list) {
    const r = g[g.length - 1];
    for (let y = 0; y < 19; y++) for (let x = 0; x < g[0]; x++) for (const path of g.slice(1, -1)) for (let i = 1; i < path.length; i++) {
      const [ax, ay] = path[i - 1], dx = path[i][0] - ax, dy = path[i][1] - ay, px = x + 0.5 - ax, py = y + 0.5 - ay, t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy)));
      if (Math.hypot(px - t * dx, py - t * dy) <= r) on.add((y + 1) * cols + left + x + 1);
    }
    left += g[0] + 1;
  }
  const near = i => [-cols - 1, -cols, -cols + 1, -1, 1, cols - 1, cols, cols + 1].some(d => on.has(i + d));
  const data = Array.from({ length: cols * rows }, (_, i) => (on.has(i) ? CREAM : near(i) ? ground + "B3" : null));
  return Dots({ data, columns: cols, gap: 0, shape: "square", empty: "clear", width: (height / rows) * cols, height, label: "Température", accentable: true });
};
const degrees = (v, ctx, height) => bigNumber(v.temp + "°" + unitOf(ctx), height, v.ground);

// Grands stades français (Wikidata, Wikipédia) : comparés à la position sur l'iPhone, rien n'est envoyé
const STADIUMS = "Stade de France|48.9244|2.36;Parc des Princes|48.8414|2.2531;Stade Jean-Bouin|48.8432|2.2529;Paris La Défense Arena|48.8957|2.2296;Stade Charléty|48.8187|2.3466;Vélodrome|43.2698|5.3959;Groupama Stadium|45.7652|4.9821;Stade de Gerland|45.7238|4.8323;Stade Pierre-Mauroy|50.612|3.1306;Stadium Lille Métropole|50.6311|3.1375;Matmut Atlantique|44.8973|-0.5615;Chaban-Delmas|44.8292|-0.5981;Geoffroy-Guichard|45.4609|4.3903;Bollaert-Delelis|50.4329|2.8149;Allianz Riviera|43.7051|7.1926;La Beaujoire|47.2561|-1.5247;Stadium de Toulouse|43.5833|1.4341;Ernest-Wallon|43.6219|1.4156;Stade Océane|49.4989|0.1697;La Mosson|43.6206|3.8128;Roazhon Park|48.1074|-1.7128;Saint-Symphorien|49.1099|6.1595;La Meinau|48.5594|7.7574;Stade du Hainaut|50.3485|3.5318;Louis-Dugauguez|49.6943|4.9383;Auguste-Delaune|49.2472|4.0248;Michel-d'Ornano|49.1796|-0.3967;Stade de l'Aube|48.3062|4.0982;Marcel-Picot|48.696|6.2122;Stade des Alpes|45.1875|5.7402;Auguste-Bonal|47.5124|6.8112;Le Moustoir|47.7487|-3.3693;Stade de la Méditerranée|43.3363|3.2666;Les Costières|43.816|4.3593;Le Roudourou|48.5652|-3.1655;Marcel-Michelin|45.79|3.1076;Gabriel-Montpied|45.8158|3.1216;Raymond-Kopa|47.4591|-0.5316;Gaston-Petit|46.8007|1.7238;Parsemain|43.4682|4.948;Jean-Dauger|43.4855|-1.4794;Guy-Boniface|43.8954|-0.4826;Aimé-Giral|42.7155|2.89;Stade Mayol|43.119|5.9366;Maurice-Trélut|43.2208|0.0723;Armand-Cesari|42.652|9.443;Marcel-Deflandre|46.1583|-1.1784;Gaston-Gérard|47.3262|5.0676;Georges-Pompidou|44.9456|4.9193;Francis-Le Blé|48.4029|-4.4615;Abbé-Deschamps|47.7868|3.5887;Stade du Hameau|43.3097|-0.3171".split(";").map(s => s.split("|"));
// Gares les plus fréquentées (données ouvertes SNCF) et aéroports (Wikidata), comparés de la même façon
const STATIONS = "Paris Gare du Nord|48.8802|2.3552;Paris Gare de Lyon|48.8449|2.3735;Paris Saint-Lazare|48.8762|2.3253;Paris Montparnasse|48.8412|2.3205;Lyon Part Dieu|45.7606|4.8594;Paris Est|48.8767|2.3584;Juvisy-sur-Orge|48.6892|2.3827;Magenta|48.8799|2.3584;Haussmann Saint-Lazare|48.8748|2.3286;Saint-Denis|48.9355|2.3460;Aulnay-sous-Bois|48.9318|2.4943;Saint-Michel Notre-Dame|48.8535|2.3455;La Défense|48.8931|2.2376;Bibliothèque François Mitterrand|48.8298|2.3768;Strasbourg|48.5850|7.7346;Lille Flandres|50.6366|3.0699;Le Bourget|48.9310|2.4257;Versailles Chantiers|48.7958|2.1359;Bordeaux Saint-Jean|44.8259|-0.5567;Garges - Sarcelles|48.9766|2.3908;Paris Austerlitz|48.8423|2.3649;Ermont - Eaubonne|48.9803|2.2718;Nantes|47.2161|-1.5424;Val de Fontenay|48.8542|2.4891;Marseille Saint-Charles|43.3027|5.3804;Melun|48.5277|2.6554;Noisy-le-Sec|48.8963|2.4593;Bondy|48.8942|2.4786;Houilles - Carrières-sur-Seine|48.9200|2.1851;Villeneuve-Saint-Georges|48.7301|2.4460;Asnières-sur-Seine|48.9058|2.2832;Rennes|48.1035|-1.6727;Épinay - Villetaneuse|48.9584|2.3287;Argenteuil|48.9469|2.2573;La Courneuve - Aubervilliers|48.9242|2.3844;Maisons-Alfort - Alfortville|48.8021|2.4270;Pierrefitte - Stains|48.9641|2.3721;Toulouse Matabiau|43.6112|1.4536;La Plaine Stade de France - Saint-Denis - Aubervilliers|48.9184|2.3626;Rosa Parks|48.8960|2.3740;Cergy Préfecture|49.0364|2.0798;Évry-Courcouronnes|48.6255|2.4286;Villiers-le-Bel - Gonesse - Arnouville|48.9942|2.4162;Corbeil-Essonnes|48.6140|2.4740;Poissy|48.9329|2.0414;Nice|43.7046|7.2619;Metz|49.1095|6.1766;Nancy|48.6899|6.1746;Grenoble|45.1915|5.7146;Lyon Perrache|45.7485|4.8257;Dijon|47.3234|5.0272;Rouen Rive Droite|49.4488|1.0941;Angers Saint-Laud|47.4646|-0.5568;Annemasse|46.1992|6.2365;Montpellier Saint-Roch|43.6047|3.8807;Mulhouse|47.7422|7.3424;Amiens|49.8907|2.3126;Creil|49.2638|2.4692;Lille Europe|50.6392|3.0758;Le Mans|47.9957|0.1926;Tours|47.3898|0.6937;Chambéry - Challes-les-Eaux|45.5713|5.9195;Saint-Étienne Châteaucreux|45.4434|4.3997;Cannes|43.5538|7.0197;Toulon|43.1284|5.9293;Colmar|48.0732|7.3470;Orléans|47.9080|1.9047;Reims|49.2590|4.0244;Clermont-Ferrand|45.7789|3.1005;Arras|50.2867|2.7819;Nîmes|43.8323|4.3658;Avignon TGV|43.9216|4.7861;Saint-Pierre-des-Corps|47.3861|0.7236;Caen|49.1764|-0.3476;Douai|50.3717|3.0900;Aix-en-Provence TGV|43.4552|5.3175;Thionville|49.3539|6.1695;Annecy|45.9020|6.1218;Poitiers|46.5823|0.3332;Valenciennes|50.3633|3.5171;Compiègne|49.4220|2.8237;Avignon Centre|43.9419|4.8053;Chartres|48.4482|1.4813;Valence TGV Rhône-Alpes Sud|44.9915|4.9787;Antibes|43.5858|7.1195;Sélestat|48.2601|7.4433;La Rochelle|46.1527|-1.1453;Valence|44.9280|4.8933;Besançon Viotte|47.2470|6.0220;Narbonne|43.1904|3.0059;Hazebrouck|50.7250|2.5413;Chantilly - Gouvieux|49.1872|2.4598;Villefranche-sur-Saône|45.9845|4.7208;Menton|43.7744|7.4933;Brest|48.3881|-4.4789;Nice Saint-Augustin|43.6707|7.2162;Nice Riquier|43.7056|7.2902;Bellegarde-sur-Valserine|46.1094|5.8235;Aix-les-Bains le Revard|45.6882|5.9094;Vannes|47.6652|-2.7525;Vienne|45.5212|4.8742;Dunkerque|51.0305|2.3690;Bourgoin-Jallieu|45.5840|5.2734;Angoulême|45.6536|0.1646;Vernon - Giverny|49.0913|1.4786;Montpellier Sud de France|43.5948|3.9246;Haguenau|48.8134|7.7827;Béthune|50.5214|2.6406;Lyon Jean Macé|45.7450|4.8414;Saint-Brieuc|48.5076|-2.7650;Les Aubrais|47.9268|1.9066;Le Havre|49.4930|0.1257;Beauvais|49.4265|2.0887;Lorient Bretagne Sud|47.7556|-3.3662;La Roche-sur-Foron|46.0676|6.3039;Lens|50.4268|2.8283;Libourne|44.9159|-0.2363;Bourg-en-Bresse|46.2004|5.2151;Molsheim|48.5371|7.5004;Perpignan|42.6963|2.8798;Limoges Bénédictins|45.8361|1.2674;Blois - Chambord|47.5854|1.3238;Saint-Malo|48.6469|-2.0042;Laval|48.0762|-0.7609;Lyon Vaise|45.7799|4.8040;Belfort|47.6333|6.8540;Thonon-les-Bains|46.3690|6.4817;Ambérieu-en-Bugey|45.9540|5.3424;Saint-Louis|47.5906|7.5560;Quimper|47.9945|-4.0921;Bayonne|43.4968|-1.4703;Béziers|43.3363|3.2189;Hagondange|49.2536|6.1645;Montargis|48.0069|2.7428;Saverne|48.7445|7.3621;Orry-la-Ville - Coye|49.1390|2.4900;Voiron|45.3640|5.5951;Saint-Nazaire|47.2864|-2.2111;Vierzon|47.2265|2.0598;Chalon-sur-Saône|46.7816|4.8435;Saint-Raphaël Valescure|43.4236|6.7691;Agen|44.2083|0.6209;Sète|43.4125|3.6966;Givors|45.5849|4.7661;Saint-Quentin|49.8400|3.2970;Calais|50.9535|1.8508;Charleville-Mézières|49.7679|4.7250;Pau|43.2918|-0.3696;Vichy|46.1270|3.4304;Dreux|48.7315|1.3702;Dax|43.7205|-1.0503;La Roche-sur-Yon|46.6721|-1.4356;Redon|47.6520|-2.0878;Cagnes-sur-Mer|43.6581|7.1486;Épernon|48.6052|1.6813;Mâcon|46.3026|4.8249;Montauban Ville Bourbon|44.0144|1.3415;Rive-de-Gier|45.5243|4.6066;Château-Thierry|49.0382|3.4095;Lyon Saint-Paul|45.7660|4.8271;Lisieux|49.1383|0.2311;Niort|46.3195|-0.4546;Ancenis|47.3693|-1.1778;Bourges|47.0941|2.3943;Auray|47.6802|-3.0000;Champagne-Ardenne TGV|49.2148|3.9946;Biganos Facture|44.6374|-0.9662;La Verpillière|45.6276|5.1509;Nevers|46.9873|3.1507;Riom - Châtel-Guyon|45.8900|3.1205;Brive-la-Gaillarde|45.1526|1.5287;Crépy-en-Valois|49.2312|2.8865;Bailleul|50.7292|2.7344;Châlons-en-Champagne|48.9553|4.3487;Clisson|47.0861|-1.2862;Périgueux|45.1874|0.7079;Saint-Agne|43.5797|1.4502;Troyes|48.2961|4.0653;Saint-Germain-au-Mont-d'Or|45.8884|4.8043;Les Arcs - Draguignan|43.4555|6.4825;Sens|48.1979|3.2678;Pessac|44.8046|-0.6319;Pont-à-Mousson|48.9006|6.0508;Savenay|47.3586|-1.9510;Saint-Chamond|45.4726|4.5169;Beaune|47.0231|4.8484;Arcachon|44.6590|-1.1652;Évreux Normandie|49.0187|1.1496;Libercourt|50.4802|3.0087;Carcassonne|43.2180|2.3518;Moirans|45.3222|5.5819;Épernay|49.0463|3.9598;Guingamp|48.5557|-3.1433;Vitré|48.1227|-1.2118;La Tour-du-Pin|45.5603|5.4501;Cenon|44.8563|-0.5336;Aubagne|43.2960|5.5666;Saumur|47.2690|-0.0714;Maintenon|48.5855|1.5921;Roanne|46.0394|4.0632;Dole|47.0961|5.4881;Lunéville|48.5882|6.4973;Orchies|50.4770|3.2489;Aulnoye-Aymeries|50.1975|3.8434;Nîmes Pont du Gard|43.8168|4.5077;Belleville sur Sâone|46.1119|4.7290;Yvetot|49.6220|0.7501;Boulogne-sur-Mer|50.7157|1.6096;Clermont de l'Oise|49.3853|2.4177;Juan les Pins|43.5709|7.1114;Laon|49.5706|3.6244;Épinal|48.1780|6.4418;Sablé-sur-Sarthe|47.8416|-0.3419;Saint-Omer|50.7536|2.2668;Abbeville|50.1022|1.8245;Montélimar|44.5591|4.7448;Le Péage-de-Roussillon|45.3718|4.7954;Laroche - Migennes|47.9610|3.5132;Lunel|43.6794|4.1311;Saintes|45.7487|-0.6179;Saint-Laurent-du-Var|43.6625|7.1944;Armentières|50.6808|2.8776;Langon|44.5554|-0.2555;Méru|49.2323|2.1325;Calais - Fréthun|50.9012|1.8109;Landerneau|48.4536|-4.2565;Sarrebourg|48.7381|7.0529;Obernai|48.4622|7.4888;Muret|43.4648|1.3244;Trouville - Deauville|49.3600|0.0842;Pont-Sainte-Maxence|49.3097|2.6029;Miramas|43.5807|5.0003;Grenoble Universités - Gières|45.1849|5.7847;Carnoles|43.7620|7.4814;Bréauté - Beuzeville|49.6034|0.4175;Morlaix|48.5780|-3.8325;L'Arbresle|45.8333|4.6183;Meximieux - Pérouges|45.9016|5.1935;Biarritz|43.4594|-1.5459;Tarbes|43.2400|0.0694;Montbéliard|47.5105|6.8014;Tergnier|49.6592|3.2972;Saint-Amand-les-Eaux|50.4433|3.4195;Montmélian|45.5031|6.0433;Moulins sur Allier|46.5613|3.3388;Pontcharra sur Bréda|45.4342|6.0079;Lyon Gorge de Loup|45.7661|4.8046;Cholet|47.0657|-0.8696;Amboise|47.4215|0.9813;Arles|43.6849|4.6320;Bischwiller|48.7658|7.8517;Agde|43.3173|3.4662;Uckange|49.3033|6.1568;Albigny - Neuville|45.8749|4.8329;Lamballe|48.4661|-2.5115;Cambrai|50.1766|3.2412;Les Sables-d'Olonne|46.4999|-1.7811;Saint-André-de-Cubzac|44.9913|-0.4405;Noyon|49.5774|3.0064;Templeuve|50.5286|3.1756;Dol-de-Bretagne|48.5442|-1.7505;Hyères|43.1089|6.1242;Brumath|48.7331|7.7004;Rumilly|45.8630|5.9479;Dieppe|49.9218|1.0811;Montluel|45.8478|5.0575;Chambly|49.1636|2.2405;Aix-en-Provence|43.5229|5.4453;Tourcoing|50.7168|3.1680;Soissons|49.3692|3.3381;Montfort-sur-Meu|48.1389|-1.9491;Marseille Blancarde|43.2961|5.4066;Saint-Clair - Les Roches|45.4504|4.7697;Tarare|45.8899|4.4392;Rochefort|45.9472|-0.9636;Besançon Franche-Comté TGV|47.3074|5.9532".split(";").map(s => s.split("|"));
const AIRPORTS = "Paris-CDG|49.0097|2.5478|3.2;Paris-Orly|48.7233|2.3794;Bâle-Mulhouse|47.5997|7.5316;Nice-Côte d'Azur|43.6653|7.2150;Lyon-Saint-Exupéry|45.7256|5.0811;Marseille-Provence|43.4367|5.2150;Toulouse-Blagnac|43.6350|1.3678;Paris-Le Bourget|48.9600|2.4350;Paris-Beauvais|49.4544|2.1128;Nantes Atlantique|47.1569|-1.6078;Bordeaux-Mérignac|44.8283|-0.7156;Roland-Garros|-20.8900|55.5164;Strasbourg-Entzheim|48.5419|7.6344;Ajaccio|41.9239|8.8025;Brest Bretagne|48.4472|-4.4217;Montpellier-Méditerranée|43.5789|3.9593;Biarritz-Pays basque|43.4683|-1.5233;Rennes-Bretagne|48.0683|-1.7261;Figari Sud Corse|41.5022|9.0967;Félix-Éboué|4.8197|-52.3619;Lille-Lesquin|50.5633|3.0869;Dzaoudzi-Pamandzi|-12.8067|45.2806;Grenoble-Isère|45.3631|5.3328;Aimé-Césaire|14.5922|-60.9964;Perpignan-Rivesaltes|42.7406|2.8706;Maryse-Condé|16.2642|-61.5258;Tarbes-Lourdes-Pyrénées|43.1850|-0.0019;Bastia Poretta|42.5500|9.4847;Caen-Carpiquet|49.1733|-0.4500;Calvi-Sainte-Catherine|42.5250|8.7900;Pau-Pyrénées|43.3800|-0.4186;Deauville-Normandie|49.3653|0.1542;Carcassonne-Salvaza|43.2158|2.3086;Toulon-Hyères|43.0972|6.1461;Metz-Nancy-Lorraine|48.9783|6.2467;Limoges-Bellegarde|45.8608|1.1803;Châlons-Vatry|48.7733|4.2061;La Rochelle-île de Ré|46.1792|-1.1953;Clermont-Ferrand Auvergne|45.7858|3.1625;Poitiers-Biard|46.5875|0.3067;Avignon-Provence|43.9067|4.9019;Saint-Étienne-Loire|45.5342|4.2972;Bergerac-Dordogne-Périgord|44.8244|0.5206;Chambéry-Savoie|45.6392|5.8800;Nîmes-Garons|43.7575|4.4164;Béziers-Vias|43.3233|3.3533;Rodez-Aveyron|44.4078|2.4828;Tours Val de Loire|47.4319|0.7231;Dole-Jura|47.0422|5.4244;Quimper-Bretagne|47.9750|-4.1678;Golfe de Saint-Tropez-La Môle|43.2054|6.4816;Dinard Pleurtuit Saint-Malo|48.5878|-2.0800;Agen-La Garenne|44.1747|0.5906;Cannes-Mandelieu|43.5464|6.9542;Annecy Haute-Savoie Mont-Blanc|45.9308|6.1064;Lorient Bretagne Sud|47.7606|-3.4400;Havre-Octeville|49.5339|0.0881;Aurillac|44.8975|2.4167;Le Touquet-Élisabeth II|50.5147|1.6275;Brive-Vallée de la Dordogne|45.0397|1.4856;Angers-Loire|47.5603|-0.3122;Lannion|48.7544|-3.4719;Castres-Mazamet|43.5550|2.2906;Rouen Vallée de Seine|49.3908|1.1839".split(";").map(s => s.split("|"));
// Grandes villes qui ont leur propre paysage : décor|latitude|longitude|rayon en km
const CITIES = "paris|48.8566|2.3522|11;londres|51.5074|-0.1278|18;newyork|40.7306|-73.9866|20;tokyo|35.6812|139.7300|20;rome|41.8931|12.4828|14;barcelone|41.3888|2.1590|9;amsterdam|52.3740|4.8897|9;venise|45.4371|12.3327|8;athenes|37.9755|23.7348|12;istanbul|41.0200|28.9700|20;moscou|55.7522|37.6156|20;dubai|25.1500|55.2500|25;lecaire|30.0300|31.2200|22;sydney|-33.8678|151.2073|18;rio|-22.9400|-43.2000|22;sanfrancisco|37.7749|-122.4194|12;pekin|39.9075|116.3972|22;hongkong|22.3000|114.1700|15;singapour|1.3200|103.8400|22;berlin|52.5200|13.4050|18".split(";").map(s => s.split("|"));
const km = (a, b, c, d) => Math.hypot(a - c, (b - d) * Math.cos((a * Math.PI) / 180)) * 111.2;
// Le lieu le plus proche d'une liste, s'il est à moins de reach km (ou de son propre rayon)
const nearest = (list, la, lo, reach) => { const [far, hit] = list.map(s => [km(la, lo, +s[1], +s[2]), s]).sort((x, y) => x[0] - y[0])[0]; return far < +(hit[3] ?? reach) ? hit[0] : null; };
const ask = async (url, what) => { const r = new Request(url); r.timeoutInterval = 12; const j = await r.loadJSON(); if (r.response.statusCode !== 200) throw new Error("HTTP " + r.response.statusCode + " for " + what); return j; };
// La ville est cherchée dans la langue de l'iPhone : 東京 n'est trouvé qu'en japonais
const lookUp = async (name, count, locale) => (await ask("https://geocoding-api.open-meteo.com/v1/search?count=" + count + "&language=" + (locale || "fr").slice(0, 2).toLowerCase() + "&name=" + encodeURIComponent(name), "geocoding")).results ?? [];
// Désert ou jungle : moyennes de pluie (mm) et de température (°C) de la NASA, sur 20 ans. Le lieu est arrondi à 0,1°
const climateOf = async (la, lo) => {
  const p = (await ask("https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=PRECTOTCORR,T2M&community=AG&longitude=" + lo.toFixed(1) + "&latitude=" + la.toFixed(1) + "&format=JSON", "climate")).properties.parameter;
  const rain = p.PRECTOTCORR.ANN * 365, warm = p.T2M.ANN;
  return warm > 0 && rain < 10 * warm + 150 ? "desert" : rain >= 1500 && Math.min(...Object.values(p.T2M)) >= 18 ? "jungle" : null;
};
// Quel décor : 28 altitudes autour du lieu (autour de 0 = la mer, bien plus bas = une cuvette sèche), puis la population et le relief
const decorOf = async (la, lo, people) => {
  if (km(la, lo, 43.69, -1.41) < 5.5) return "seignosse";
  const spots = [[la, lo], ...[[2, 8], [4, 12], [8, 8]].flatMap(([d, n]) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [la + (d * Math.cos(a)) / 111.2, lo + (d * Math.sin(a)) / (111.2 * Math.cos((la * Math.PI) / 180))]; }))];
  const high = (await ask("https://api.open-meteo.com/v1/elevation?latitude=" + spots.map(p => p[0].toFixed(3)) + "&longitude=" + spots.map(p => p[1].toFixed(3)), "elevation")).elevation;
  if (high.slice(1, 21).filter(h => h <= 0 && h > -10).length >= 3) return "mer";
  if (people >= 100000) return "ville";
  const wild = Math.abs(la) < 48 ? await climateOf(la, lo) : null;
  if (wild) return wild;
  if (high[0] >= 600 || Math.max(...high) - high[0] >= 500) return "montagne";
  return people >= 40000 ? "ville" : "campagne";
};

const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const nowIn = (ctx, zone) => { const p = {}; for (const { type, value } of new Intl.DateTimeFormat("en-US", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ctx.now))) p[type] = value; return { date: p.year + "-" + p.month + "-" + p.day, hour: +p.hour % 24 }; };
const clockOf = iso => +iso.slice(11, 13) + +iso.slice(14, 16) / 60;

// Ce que montre le widget : l'heure choisie, sinon l'heure en cours
const view = ctx => {
  const d = ctx.state.data;
  if (!d) return null;
  const now = nowIn(ctx, d.zone);
  let day = d.days.findIndex(x => x.date === now.date);
  if (day < 0) day = d.days.length - 1;
  const date = d.days[day].date, hours = d.hours.filter(h => h.date === date);
  const hour = ctx.state.pick && ctx.state.pick.date === date ? ctx.state.pick.hour : now.hour;
  const at = hours.find(h => h.hour === hour) ?? hours[hours.length - 1];
  const rise = clockOf(d.days[day].rise), set = clockOf(d.days[day].set);
  const cond = condOf(at.code, at.wind), phase = phaseOf(at.hour, rise, set), say = SAY[langOf(ctx)], word = say[wordOf(at.code, cond, phase)];
  const sun = at.hour === Math.floor(set) ? say.set + " " + timeOf(d.days[day].set, ctx) : at.hour === Math.floor(rise) ? say.rise + " " + timeOf(d.days[day].rise, ctx) : "";
  return { d, say, place: d.place || say.here, clock: hourOf(at.hour, ctx), day, date, hours, at, nowHour: now.hour, isNow: at.hour === now.hour, rise, set, cond, phase, word, sun, ground: "#" + DARK[cond][look(at.hour, rise, set)], art: cond + "-" + look(at.hour, rise, set), temp: Math.round(at.temp) };
};
const unitOf = ctx => (ctx.units.temperature === "fahrenheit" ? "F" : "C");

const step = (ctx, n, round = false) => {
  const v = view(ctx);
  if (!v) return;
  const to = v.at.hour + n, hour = round ? (to + 24) % 24 : Math.max(0, Math.min(23, to));
  ctx.state.pick = hour === v.nowHour ? null : { date: v.date, hour };
};


async function load(ctx) {
  const typed = (settingsOf(ctx).location || "").trim(), old = ctx.state.data;
  let la, lo, place, people = 0, spot = null;
  if (typed) {
    const hits = await lookUp(typed, 10, ctx.locale), big = hits.find(h => h.name === hits[0].name && h.population >= 50000);
    const hit = hits[0]?.population >= 5000 ? hits[0] : big ?? hits[0]; // « Venise » est d'abord un village de Haute-Saône
    if (!hit) { ctx.state.data = null; ctx.state.missing = true; return; }
    la = hit.latitude; lo = hit.longitude; place = hit.name; people = hit.population ?? 0;
  } else {
    let here;
    try { here = await whereAmI(); } catch (e) { ctx.state.data = null; throw e; }
    la = here.latitude; lo = here.longitude; place = here.place?.city ?? here.place?.name ?? "";
    const rough = here.accuracy > 300;
    for (const [decor, list, reach] of [["stade", STADIUMS, rough ? 0.7 : 0.4], ["gare", STATIONS, rough ? 0.45 : 0.25], ["aeroport", AIRPORTS, 2]]) { const name = spot ? null : nearest(list, la, lo, reach); if (name) spot = { decor, name }; }
  }
  const lat = la.toFixed(2), lon = lo.toFixed(2), key = lat + "," + lon, same = old && old.key === key;
  const city = nearest(CITIES, la, lo, 0);
  let base = same ? old.base : null;
  if (!base && !city) try {
    if (!typed && place) people = (await lookUp(place, 10, ctx.locale)).find(r => km(la, lo, r.latitude, r.longitude) < 20)?.population ?? 0;
    base = await decorOf(+lat, +lon, people);
  } catch (e) { console.log("décor: " + e.message); }
  const d = await ask("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon
    + "&hourly=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=5&temperature_unit=" + ctx.units.temperature, "forecast");
  ctx.state.missing = false;
  ctx.state.data = {
    place: spot ? spot.name : place, key, base, decor: spot ? spot.decor : city ?? base ?? "campagne", zone: d.timezone,
    hours: d.hourly.time.slice(0, 72).map((t, i) => ({ date: t.slice(0, 10), hour: +t.slice(11, 13), temp: d.hourly.temperature_2m[i], code: d.hourly.weather_code[i] ?? 0, wind: d.hourly.wind_speed_10m?.[i] ?? 0 })),
    days: d.daily.time.map((t, i) => ({ date: t, code: d.daily.weather_code[i] ?? 0, hi: d.daily.temperature_2m_max[i], lo: d.daily.temperature_2m_min[i], rise: d.daily.sunrise[i], set: d.daily.sunset[i] })),
  };
}

// ---------- Partie propre à Scriptable ----------
const files = FileManager.local(), folder = files.joinPath(files.documentsDirectory(), "meteo-pixel");
if (!files.fileExists(folder)) files.createDirectory(folder, true);

// Le champ « Parameter » du widget : une ville, une langue (fr, en, es, de, it, pt), ou les deux : « Tokyo, en »
const parts = String(args.widgetParameter ?? "").split(",").map(s => s.trim()).filter(Boolean);
const asked = parts.length && SAY[parts[parts.length - 1].toLowerCase()] ? parts.pop().toLowerCase() : null;
const town = parts.join(", ");
const locale = Device.locale().replace("_", "-"), speech = Device.preferredLanguages()[0] ?? "en"; // sert à chercher les villes ; le texte est en anglais, sauf langue demandée
const us = /-(US|LR|BS|BZ|KY|PW)\b/.test(locale);
let twelve = us;
try { twelve = !!new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12; } catch (e) {}

async function whereAmI() {
  Location.setAccuracyToHundredMeters();
  const p = await Location.current();
  let place = null;
  try { const a = (await Location.reverseGeocode(p.latitude, p.longitude, speech))[0]; place = { city: a.locality ?? undefined, name: a.subLocality ?? a.name }; } catch (e) {}
  return { latitude: p.latitude, longitude: p.longitude, accuracy: p.horizontalAccuracy, place };
}

const memory = files.joinPath(folder, "etat-" + encodeURIComponent(town || "ici").replace(/%/g, "") + ".json");
let saved = null;
try { if (files.fileExists(memory)) saved = JSON.parse(files.readString(memory)); } catch (e) {}
const ctx = {
  now: Date.now(), locale: speech, settings: { location: town, option: Object.keys(LANGS).find(name => LANGS[name] === (asked ?? "en")) },
  units: { temperature: us ? "fahrenheit" : "celsius", hours: twelve ? 12 : 24 },
  state: { data: saved, missing: false, pick: null },
};
// Sur l'écran d'accueil, un appui lance le script deux fois : une pour l'action, une pour redessiner le widget.
// La première peut ne connaître ni la taille ni le réglage du widget : le bouton porte donc lui-même l'heure à montrer et où la ranger.
// Elle est rangée à deux endroits, dans le trousseau de Scriptable et dans un fichier. Le choix s'efface après 15 minutes
const size = config.widgetFamily ?? "large", slot = "meteo-pixel-" + (town || "ici") + "-" + size;
const arrows = typeof new ListWidget().addStack().setAction === "function"; // Scriptable à jour et iOS 17
const noteOf = name => files.joinPath(folder, "heure-" + encodeURIComponent(name).replace(/%/g, "") + ".json");
const keep = (name, pick) => {
  const text = JSON.stringify({ at: ctx.now, pick });
  try { Keychain.set(name, text); } catch (e) { console.log("trousseau: " + e.message); }
  try { files.writeString(noteOf(name), text); } catch (e) { console.log("fichier: " + e.message); }
};
const recall = name => {
  const found = [];
  try { if (Keychain.contains(name)) found.push(JSON.parse(Keychain.get(name))); } catch (e) {}
  try { if (files.fileExists(noteOf(name))) found.push(JSON.parse(files.readString(noteOf(name)))); } catch (e) {}
  return found.sort((a, b) => b.at - a.at)[0];
};
let chosen = null;
if (args.widgetAction?.id) { try { chosen = JSON.parse(args.widgetAction.id); keep(chosen.slot, chosen.pick); } catch (e) { console.log("action: " + e.message); } }
const last = chosen ? { at: ctx.now, pick: chosen.pick } : recall(slot);
const touched = !!last && ctx.now - last.at < 900000;
if (touched) ctx.state.pick = last.pick;
// Météo récente ou flèche qui vient d'être touchée : on redessine tout de suite, sans réseau ni position
if (saved && (touched && ctx.now - (saved.at ?? 0) < 3600000 || ctx.now - (saved.at ?? 0) < 600000)) console.log("météo déjà connue");
else try {
  await load(ctx);
  if (ctx.state.data) ctx.state.data.at = ctx.now;
  if (ctx.state.data) files.writeString(memory, JSON.stringify(ctx.state.data));
} catch (e) { // pas de réseau ou pas de position : on garde la dernière météo connue
  console.log("météo: " + e.message);
  ctx.state.data = saved;
}

// Le paysage est gardé sur l'iPhone : il s'affiche aussi sans réseau
async function landscape(name) {
  const path = files.joinPath(folder, name.replace("/", "-"));
  if (files.fileExists(path)) { const kept = files.readImage(path); if (kept) return kept; }
  const r = new Request(ART + name);
  r.timeoutInterval = 15;
  const image = await r.loadImage();
  if (r.response.statusCode !== 200) throw new Error("image " + r.response.statusCode);
  const old = files.listContents(folder).filter(f => f.endsWith(".png"));
  if (old.length > 60) for (const f of old) files.remove(files.joinPath(folder, f));
  files.writeImage(path, image);
  return image;
}

const PX = 3; // l'image est dessinée à 3 pixels par point
const snap = n => Math.round(n * PX) / PX;
async function paint(v, family) {
  const small = family === "small", large = family === "large", W = small ? 162 : 342, H = large ? 358 : 162, floor = large ? 236 : 108;
  const c = new DrawContext();
  c.size = new Size(W * PX, H * PX);
  c.respectScreenScale = false;
  c.opaque = true;
  const box = (x, y, w, h, color, alpha = 1) => { c.setFillColor(new Color(color, alpha)); c.fillRect(new Rect(x * PX, y * PX, w * PX, h * PX)); };
  const write = (text, x, y, w, size, bold, align = "Left") => {
    let s = String(text), f = size;
    while (f > size * 0.7 && s.length * f * 0.56 > w) f -= 0.5;
    const most = Math.floor(w / (f * 0.56));
    if (s.length > most) s = s.slice(0, most - 1).trim() + "…";
    c.setTextColor(new Color(CREAM));
    c.setFont(bold ? Font.semiboldRoundedSystemFont(f * PX) : Font.regularRoundedSystemFont(f * PX));
    c["setTextAligned" + align]();
    c.drawTextInRect(s, new Rect(x * PX, y * PX, w * PX, size * 1.4 * PX));
  };
  const digits = (x, y, height, right) => {
    const n = degrees(v, ctx, height), cell = n.width / n.columns, left = right ? x - n.width : x;
    n.data.forEach((color, i) => {
      if (!color) return;
      const col = i % n.columns, row = Math.floor(i / n.columns), x0 = snap(left + col * cell), y0 = snap(y + row * cell);
      box(x0, y0, snap(left + (col + 1) * cell) - x0, snap(y + (row + 1) * cell) - y0, color.slice(0, 7), color.length > 7 ? parseInt(color.slice(7), 16) / 255 : 1);
    });
    return n.width;
  };
  const chart = (x, y, w, h) => {
    const t = v.hours.map(p => p.temp), lo = Math.min(...t) - 3, span = Math.max(...t) - lo, one = w / t.length;
    v.hours.forEach((p, i) => { const x0 = snap(x + (i + 0.15) * one), tall = snap(((p.temp - lo) / span) * h); box(x0, snap(y + h) - tall, snap(x + (i + 0.85) * one) - x0, tall, CREAM, p.hour === v.at.hour ? 1 : 0.35); });
  };
  const scale = (x, y, w) => [0, 6, 12, 18].forEach((h, i) => write(hourOf(h, ctx), x + (i * w) / 4, y, w / 4, 13, false));

  box(0, 0, W, H, v.ground);
  try { c.drawImageInRect(await landscape(v.d.decor + "/" + family[0] + "-" + v.art + ".png"), new Rect(0, 0, W * PX, H * PX)); } catch (e) { console.log("paysage: " + e.message); }
  if (!small) for (let y = 0; y < 108; y += 2) box(0, y, W, 2, v.ground, 0.6 * (1 - y / 108));
  box(0, floor, W, H - floor, v.ground);
  if (small) {
    digits(20, 20, 42);
    const room = W - (arrows ? 82 : 36);
    write(v.isNow ? v.place : v.clock, 20, 110, room, 14, true);
    write(v.word, 20, 128, room, 13, false);
    return c.getImage();
  }
  const wide = digits(W - 20, 20, large ? 54 : 42, true), room = W - 48 - wide;
  write(v.place, 20, 20, room, large ? 20 : 17, true);
  write(v.sun || v.word, 20, large ? 50 : 46, room, 15, false);
  if (!large && arrows) { chart(142, 114, 122, 28); return c.getImage(); }
  if (!large) { chart(20, 111, W - 40, 20); scale(20, 133, W - 40); return c.getImage(); }
  chart(20, 246, W - 40, 34);
  scale(20, 283, W - 40);
  if (arrows) return c.getImage();
  // Sans flèches (ancien Scriptable) : les cinq prochaines heures
  const from = v.d.hours.findIndex(h => h.date === v.date && h.hour === v.at.hour) + 1, next = v.d.hours.slice(from, from + 5);
  box(20, 304, W - 40, 1, CREAM, 0.2);
  next.forEach((h, i) => { const w = (W - 40) / 5, x = 20 + i * w; write(hourOf(h.hour, ctx), x, 309, w, 13, false, "Center"); write(Math.round(h.temp) + "°", x, 325, w, 15, true, "Center"); });
  return c.getImage();
}

// Les boutons, posés sur l'image. L'image suit la taille du widget, qui dépend de l'iPhone : les boutons aussi
const screen = Math.min(Device.screenSize().width, Device.screenSize().height), k = Device.isPad() ? 1 : Math.min(1.1, (screen * 0.862) / 342);
// L'heure que donnera un appui, préparée d'avance
const target = id => { if (id === "today") return null; const c = { ...ctx, state: { ...ctx.state } }; step(c, id === "back" ? -1 : 1, size === "small"); return c.state.pick; };
function key(row, id, label, width, fill, off, show) {
  const s = row.addStack();
  s.size = new Size(width * k, 36 * k);
  s.layoutHorizontally();
  s.centerAlignContent();
  if (fill) { s.backgroundColor = new Color(CREAM, off ? 0.07 : 0.17); s.cornerRadius = 18 * k; }
  s.addSpacer();
  show(s);
  s.addSpacer();
  if (!off) s.setAction(label, { id: JSON.stringify({ slot, pick: target(id) }) });
}
function buttons(w, v, family) {
  const small = family === "small", large = family === "large";
  const arrow = (row, id, off) => key(row, id, id === "back" ? "Heure précédente" : "Heure suivante", small ? 40 : 52, true, off, s => {
    const i = s.addImage(SFSymbol.named(id === "back" ? "chevron.left" : "chevron.right").image);
    i.imageSize = new Size(16 * k, 16 * k);
    i.tintColor = new Color(CREAM, off ? 0.4 : 1);
  });
  w.setPadding(0, 16 * k, 16 * k, 16 * k);
  w.addSpacer();
  const row = w.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  if (small) { row.addSpacer(); arrow(row, "next", false); return; }
  arrow(row, "back", v.at.hour <= 0);
  row.addSpacer(large ? null : 4 * k);
  key(row, "today", "Maintenant", large ? 120 : 62, false, false, s => { const t = s.addText(v.isNow ? v.clock : v.clock + " ↺"); t.font = Font.semiboldRoundedSystemFont(15 * k); t.textColor = new Color(CREAM); t.lineLimit = 1; t.minimumScaleFactor = 0.6; });
  row.addSpacer();
  arrow(row, "next", v.at.hour >= 23);
}

const say = SAY[langOf(ctx)];
async function build(family) {
  const w = new ListWidget(), v = view(ctx);
  w.refreshAfterDate = new Date(Math.floor(ctx.now / 3600000) * 3600000 + 3600000);
  if (/^accessory/.test(family)) { // écran verrouillé
    w.addText(v ? Math.round(v.at.temp) + "° " + v.word : say.weather);
    return w;
  }
  if (v) { w.setPadding(0, 0, 0, 0); w.backgroundImage = await paint(v, family); if (arrows) buttons(w, v, family); return w; }
  w.backgroundColor = new Color("#071226");
  const t = w.addText(ctx.state.missing ? say.missing : say.loading);
  t.textColor = new Color(CREAM);
  t.font = Font.semiboldRoundedSystemFont(15);
  return w;
}

if (config.runsInWidget) Script.setWidget(await build(config.widgetFamily === "extraLarge" ? "medium" : config.widgetFamily ?? "medium"));
else await (await build("large")).presentLarge(); // lancé dans l'app : aperçu, et demande d'accès à la position
Script.complete();
