# Météo pixel 🌅

**Un widget météo en pixel art pour iPhone et Android, dont le paysage change avec l'heure, le temps et l'endroit où tu es.**

🇫🇷 Français ci-dessous · 🇬🇧 [English version](#english)

### Choisis ta version

- ✨ **[Claude (abonnement)](#installer-avec-claude)**
- 📱 **[iPhone gratuit](#installer-gratuitement-avec-scriptable)**, avec l'app Scriptable
- 🤖 **[Android](#installer-sur-android)**, gratuit, avec une petite app à télécharger

![Dix aperçus du widget : plage, campagne, montagne, gare, ville, stade et aéroport, de jour, de nuit et sous l'orage](apercu/apercu.png)

▶️ **[Voir la vidéo de démo (37 s)](apercu/demo.mp4)** · 🆕 **[Voir les nouveautés (49 s)](apercu/nouveautes.mp4)**

> Les images et la vidéo sont des démonstrations : la météo affichée y est inventée, et sur ton téléphone le paysage est une image fixe qui change au fil des heures.

---

## Quelle version choisir ?

| | iPhone gratuit | Android | Claude |
| --- | --- | --- | --- |
| **Prix** | Gratuit | Gratuit | Abonnement Claude Pro, Max ou Ultra |
| **Téléphone** | iPhone, iOS 17 ou plus récent pour les flèches | Android 8 ou plus récent | iPhone, iOS 26.4 ou plus récent |
| **Fichier à prendre** | `Meteo Pixel.js` | `meteo-pixel.apk` | `widget.js` et `widget.json` |
| **Guide** | 👉 **[iPhone gratuit](#installer-gratuitement-avec-scriptable)** | 👉 **[Android](#installer-sur-android)** | 👉 **[Claude](#installer-avec-claude)** |

⚠️ Les fichiers ne sont pas interchangeables : `widget.js` ne fait rien dans Scriptable.

## Installer gratuitement avec Scriptable

1. Installe **[Scriptable](https://apps.apple.com/app/scriptable/id1405459188)** depuis l'App Store (gratuit).
2. Ouvre 👉 **[le code de Meteo Pixel.js](https://raw.githubusercontent.com/AxelCorral/meteo-pixel-widget/main/Meteo%20Pixel.js)**. Garde le doigt appuyé sur le texte, touche **Tout sélectionner**, puis **Copier**.
3. Dans Scriptable, touche **+** et colle le code. Touche le nom du script en haut pour l'appeler `Meteo Pixel`.
4. Touche **▶** et accepte la position. Le widget s'affiche en grand.
5. Sur l'écran d'accueil, garde le doigt appuyé, puis **Modifier › Ajouter un widget › Scriptable**, et choisis une taille.
6. Garde le doigt appuyé sur le widget, touche **Modifier le widget**, puis choisis **Meteo Pixel** dans **Script**.

**Ville et langue :** au même endroit, remplis le champ **Parameter**.

| Tu écris | Tu obtiens |
| --- | --- |
| rien | Ta position, en anglais |
| `fr` | Ta position, en français |
| `Tokyo` | Tokyo, en anglais |
| `Tokyo, fr` | Tokyo, en français |

Langues : `fr`, `en`, `es`, `de`, `it`, `pt`.

**Rien ne se passe quand tu touches ▶ ?** Vérifie que la première ligne du script est `// Variables used by Scriptable.` Sinon, ce n'est pas le bon fichier ou il manque un bout : efface tout et recommence à l'étape 2.

**Les flèches n'apparaissent pas ?** Mets Scriptable à jour depuis l'App Store. Si elles ne réagissent pas, retire le widget et ajoute-le de nouveau.

## Installer sur Android

1. Sur ton téléphone, touche ⬇️ **[Télécharger meteo-pixel.apk](https://github.com/AxelCorral/meteo-pixel-widget/releases/latest/download/meteo-pixel.apk)** (environ 300 Ko).
2. Ouvre le fichier téléchargé. Android te prévient que l'app ne vient pas du Play Store : c'est normal. Autorise ton navigateur à installer des apps, puis touche **Installer**. Tu pourras retirer cette autorisation juste après.
3. Ouvre **Météo pixel** et accepte la position, ou écris une ville et touche **Enregistrer**.
4. Sous **Ajouter le widget à l'écran d'accueil**, touche **Petit**, **Moyen** ou **Grand**, puis confirme. Si rien ne s'affiche, appuie longuement sur l'écran d'accueil, puis choisis **Widgets › Météo pixel**.

- **Changer la taille :** appuie longuement sur le widget, puis tire ses bords.
- **Changer la ville ou la langue :** touche le paysage du widget. Chaque widget peut avoir sa propre ville.
- **Regarder les autres heures :** touche **‹** et **›**. L'heure au milieu ramène à maintenant.
- **Suivre tes déplacements :** Android demande de choisir **Toujours autoriser** pour la position. Sinon, le lieu change quand tu ouvres l'app.

**La météo ne se met plus à jour ?** Certains téléphones endorment les apps pour économiser la batterie. Dans les réglages de l'app, choisis une batterie **sans restriction**.

L'app n'a ni pub, ni compte, ni suivi. Son code est dans le dossier [`android/`](android). C'est une première version : si quelque chose ne va pas, dis-le dans l'onglet **Issues**, avec le modèle de ton téléphone.

## Installer avec Claude

La suite de cette page concerne la version Claude : [ce qu'il te faut](#ce-quil-te-faut), puis [l'installation pas à pas](#installation-pas-à-pas).

## Nouveautés de la version 1.1

- **20 grandes villes avec leurs monuments :** Paris, Londres, New York, Tokyo, Rome, Barcelone, Amsterdam, Venise, Athènes, Istanbul, Moscou, Dubaï, Le Caire, Sydney, Rio de Janeiro, San Francisco, Pékin, Hong Kong, Singapour et Berlin.
- **Deux nouveaux paysages :** le désert et la jungle, choisis selon le climat de l'endroit.
- **6 langues :** français, anglais, espagnol, allemand, italien et portugais.
- **Boutons :** le bouton ↻ disparaît, car il empêchait les autres de marcher sur l'écran d'accueil. La météo se recharge toute seule.

![Les 20 grandes villes en pixel art, chacune avec ses monuments](apercu/villes.png)

**Tu as déjà la version 1.0 ?** Télécharge les deux nouveaux fichiers ([étape 1](#étape-1--télécharger-les-deux-fichiers)), puis donne-les à Claude dans la conversation où tu as créé le widget, avec ce message :

```text
Mets à jour mon widget Météo pixel avec ces deux fichiers.
Reprends-les tels quels, sans changer le code ni le design.
```

## Ce que tu verras

- **Un paysage selon le lieu :** bord de mer, grande ville, montagne, campagne, désert, jungle, stade, gare ou aéroport, et 20 grandes villes avec leurs monuments.
- **Une lumière selon l'heure :** lever du soleil rose, journée bleue, coucher orange, nuit étoilée.
- **Le temps qu'il fait :** soleil, nuages, brume, pluie, orage, neige ou vent.
- **La température** en gros chiffres pixel, et la courbe de la journée (sauf sur le petit format).
- **Des boutons** pour regarder les autres heures de la journée.

## Ce qu'il te faut

- Un **iPhone ou un iPad** avec **iOS / iPadOS 26.4 ou plus récent**. Pour vérifier : *Réglages › Général › Informations*.
- L'**app Claude** à jour, depuis l'App Store.
- Un **abonnement Claude Pro, Max ou Ultra** : les widgets sont en bêta et ne sont pas inclus dans l'offre gratuite ([détails officiels](https://support.claude.com/fr/articles/18999074-creez-vos-propres-widgets-d-ecran-d-accueil-avec-claude-pour-ios)).

Tu n'as rien à programmer, et **tu n'as aucune image à télécharger** : le widget va les chercher tout seul.

## Installation pas à pas

Compte quelques minutes. Si une étape coince, rien n'est cassé : tu peux recommencer autant de fois que tu veux.

### Étape 1 : télécharger les deux fichiers

Sur ton iPhone, touche ces deux liens l'un après l'autre :

- ⬇️ **[Télécharger widget.js](https://github.com/AxelCorral/meteo-pixel-widget/releases/latest/download/widget.js)**
- ⬇️ **[Télécharger widget.json](https://github.com/AxelCorral/meteo-pixel-widget/releases/latest/download/widget.json)**

Si Safari te demande une confirmation, touche **Télécharger**. Les deux fichiers arrivent dans l'app **Fichiers**, en général dans le dossier **Téléchargements**. Pas besoin de les ouvrir.

### Étape 2 : les donner à Claude

1. Ouvre l'app **Claude** et commence une **nouvelle conversation**.
2. Touche **+**, choisis d'ajouter des fichiers, puis sélectionne `widget.js` et `widget.json`.
3. Copie ce message et envoie-le :

```text
Crée ce widget iPhone à partir des deux fichiers joints, widget.js et widget.json.
Reprends-les tels quels, sans changer le code ni le design.
```

4. Attends que Claude ait fini. Une carte avec le widget apparaît dans la conversation.
5. Touche la carte. Si un bouton pour vérifier ou autoriser le widget s'affiche, lis ce qu'il demande, puis accepte si tu es d'accord.

### Étape 3 : le poser sur l'écran d'accueil

1. Ouvre l'app Claude une fois, pour que ton iPhone reçoive le widget.
2. Garde le doigt appuyé sur un endroit vide de l'écran d'accueil, puis touche **Modifier**.
3. Touche **Ajouter un widget** et choisis **Claude**.
4. Fais défiler jusqu'à **Widgets**, dans la taille que tu veux. Le grand format est le plus joli.
5. Touche **Ajouter le widget**. Un panneau s'ouvre : touche **Choisir**, puis **Météo pixel**.
6. Touche à côté du panneau pour le fermer.

### Étape 4 : autoriser la position

Quand l'iPhone demande l'accès à ta position, accepte si tu veux la météo de l'endroit où tu es. Tu préfères refuser ? Aucun souci, choisis simplement une ville (juste en dessous).

🎉 C'est fini, bravo !

## Choisir une ville ou utiliser ta position

1. Garde le doigt appuyé sur le widget.
2. Touche **Modifier le widget**.
3. Dans le champ de la ville :
   - **écris un nom**, par exemple `Biarritz`, pour toujours voir cette ville ;
   - **laisse-le vide** pour suivre ta position.

Les décors **stade, gare et aéroport** n'apparaissent qu'avec ta position, quand tu es sur place. Ils couvrent les grands stades, 276 gares et 64 aéroports français. Pour qu'ils soient fiables, active **Position exacte** (« Exact location ») sur la page du widget, dans l'app Claude.

## Choisir la langue

Le widget suit la langue de ton iPhone. Pour en changer : garde le doigt appuyé sur le widget, touche **Modifier le widget**, puis **Langue**. Si la langue de ton iPhone n'est pas proposée, le widget s'affiche en anglais.

## Les boutons

| Bouton | Ce qu'il fait |
| --- | --- |
| **‹** et **›** | Montrent l'heure d'avant ou d'après |
| **L'heure** (au milieu) | Revient à maintenant |

La météo se recharge toute seule, environ une fois par heure.

Le petit format n'a que le bouton **›**. Touche le texte pour revenir à maintenant.

## Un problème ?

**Je ne trouve pas « Claude » dans la liste des widgets.**
Mets à jour l'app Claude et vérifie que tu as au moins iOS 26.4. Ouvre ensuite l'app une fois et réessaie. Si tu as activé « Exiger Face ID » pour l'app Claude, iOS cache ses widgets.

**Le widget dit qu'il n'est pas disponible pour ce compte.**
Ton offre Claude n'inclut pas les widgets : il faut Pro, Max ou Ultra.

**« Météo pixel » n'apparaît pas parmi mes widgets.**
Ouvre la conversation dans l'app Claude, touche la carte du widget, accepte ce qui est demandé, puis ajoute de nouveau le widget.

**Claude a changé l'apparence ou me répond qu'il ne peut pas.**
Recommence dans une nouvelle conversation, avec les deux fichiers et exactement le message de l'étape 2.

**Le widget affiche « Ville introuvable ».**
Vérifie l'orthographe, ou essaie la grande ville la plus proche.

**La ville affichée n'est pas la bonne.**
Vérifie que la position est autorisée pour Claude dans *Réglages › Confidentialité et sécurité › Service de localisation*. Sinon, écris la ville à la main.

**Le décor ne change pas tout de suite quand je me déplace.**
C'est normal : le widget se recharge environ une fois par heure.

**Le paysage ne s'affiche pas.**
Vérifie ta connexion internet et attends la prochaine recharge, dans l'heure. Si ça dure, le serveur d'images est peut-être indisponible : signale-le dans l'onglet **Issues** de cette page.

**Quand je touche un bouton, l'app Claude s'ouvre.**
Tu as sans doute la version 1.0 : passe à la [version 1.1](#nouveautés-de-la-version-11). Si ça continue, supprime le widget de l'écran d'accueil et ajoute-le de nouveau.

## Ta vie privée

- Ta position, arrondie à environ 1 km, et le nom de ta ville sont envoyés à **Open-Meteo** pour obtenir la météo.
- Pour reconnaître un désert ou une jungle, une position arrondie à environ 10 km peut être envoyée à un service de la **NASA**.
- La comparaison avec les grandes villes, stades, gares et aéroports se fait **sur ton téléphone**.
- Les images viennent d'un serveur **Vercel**. Il ne reçoit pas ta position, mais l'adresse de l'image indique le type de décor ou la grande ville (« gare » ou « paris », par exemple). Comme tout site, il voit ton adresse IP.

## Que contient ce dépôt ?

| Élément | À quoi ça sert |
| --- | --- |
| `Meteo Pixel.js` | Le widget pour **Scriptable** (iPhone gratuit) |
| `android/` | Le code de l'app **Android** |
| `widget.js` et `widget.json` | Le widget pour **Claude** (abonnement) |
| `apercu/` | Les images et les vidéos |
| `images-source/` | Pour les curieux : le code qui dessine tous les paysages |

## Crédits

- Widget, paysages et vidéo **réalisés avec [Claude](https://claude.ai)**, d'Anthropic. Projet personnel, sans lien officiel avec Anthropic.
- Idée visuelle inspirée de [Pixel Weather, de chatcn](https://chatcn.dev/docs/components/pixel-weather). Les paysages ont été redessinés pour ce projet.
- Données météo : [Open-Meteo.com](https://open-meteo.com/), licence CC BY 4.0.
- Climat : [NASA POWER](https://power.larc.nasa.gov/).
- Gares : [SNCF Open Data](https://ressources.data.sncf.com/), licence ODbL.
- Stades et aéroports : [Wikidata](https://www.wikidata.org/), et Wikipédia pour les stades.

---

<a id="english"></a>

# Pixel Weather 🌅 (English)

### Pick your version

- ✨ **[Claude (paid plan)](#install-with-claude)**
- 📱 **[Free on iPhone](#install-for-free-with-scriptable)**, with the Scriptable app
- 🤖 **[Android](#install-on-android)**, free, with a small app to download

**A pixel-art weather widget for iPhone and Android. Its landscape changes with the time of day, the weather and where you are.**

▶️ **[Watch the demo video (37 s)](apercu/demo.mp4)** · 🆕 **[See what's new (49 s)](apercu/nouveautes.mp4)**

> The pictures and the video are demos: the weather in them is made up, and on your iPhone the landscape is a still picture that changes through the day. The videos are in French, but the widget speaks 6 languages.

## Which version should I pick?

| | Free on iPhone | Android | Claude |
| --- | --- | --- | --- |
| **Price** | Free | Free | Claude Pro, Max or Ultra plan |
| **Phone** | iPhone, iOS 17 or later for the arrows | Android 8 or later | iPhone, iOS 26.4 or later |
| **File to use** | `Meteo Pixel.js` | `meteo-pixel.apk` | `widget.js` and `widget.json` |
| **Guide** | 👉 **[Free on iPhone](#install-for-free-with-scriptable)** | 👉 **[Android](#install-on-android)** | 👉 **[Claude](#install-with-claude)** |

⚠️ The files are not interchangeable: `widget.js` does nothing in Scriptable.

## Install for free with Scriptable

1. Install **[Scriptable](https://apps.apple.com/app/scriptable/id1405459188)** from the App Store (free).
2. Open 👉 **[the code of Meteo Pixel.js](https://raw.githubusercontent.com/AxelCorral/meteo-pixel-widget/main/Meteo%20Pixel.js)**. Touch and hold the text, tap **Select All**, then **Copy**.
3. In Scriptable, tap **+** and paste the code. Tap the script's name at the top to call it `Meteo Pixel`.
4. Tap **▶** and allow your location. The widget shows in its large size.
5. Touch and hold the Home Screen, then **Edit › Add Widget › Scriptable**, and pick a size.
6. Touch and hold the widget, tap **Edit Widget**, then choose **Meteo Pixel** under **Script**.

**City and language:** in the same place, fill in **Parameter**.

| You type | You get |
| --- | --- |
| nothing | Your location, in English |
| `fr` | Your location, in French |
| `Tokyo` | Tokyo, in English |
| `Tokyo, fr` | Tokyo, in French |

Languages: `fr`, `en`, `es`, `de`, `it`, `pt`.

**Nothing happens when you tap ▶?** Check that the first line of the script is `// Variables used by Scriptable.` If not, it is the wrong file or part of it is missing: delete everything and start again from step 2.

**No arrows?** Update Scriptable from the App Store. If they don't react, remove the widget and add it again.

## Install on Android

1. On your phone, tap ⬇️ **[Download meteo-pixel.apk](https://github.com/AxelCorral/meteo-pixel-widget/releases/latest/download/meteo-pixel.apk)** (about 300 KB).
2. Open the downloaded file. Android warns you that the app doesn't come from the Play Store: that's expected. Allow your browser to install apps, then tap **Install**. You can take this permission back right after.
3. Open **Pixel Weather** and allow your location, or type a city and tap **Save**.
4. Under **Add the widget to the home screen**, tap **Small**, **Medium** or **Large**, then confirm. If nothing shows up, touch and hold the home screen, then choose **Widgets › Pixel Weather**.

- **Change the size:** touch and hold the widget, then drag its edges.
- **Change the city or language:** tap the widget's landscape. Each widget can have its own city.
- **See the other hours:** tap **‹** and **›**. The hour in the middle goes back to now.
- **Follow you around:** Android asks you to choose **Allow all the time** for the location. Otherwise, the place changes when you open the app.

**The weather stopped updating?** Some phones put apps to sleep to save battery. In the app's settings, choose **unrestricted** battery use.

The app has no ads, no account and no tracking. Its code is in the [`android/`](android) folder. This is a first version: if something is wrong, tell us in the **Issues** tab, with your phone's model.

## Install with Claude

The rest of this page is about the Claude version: [what you need](#what-you-need), then [the step-by-step installation](#step-by-step-installation).

## New in version 1.1

- **20 big cities with their landmarks:** Paris, London, New York, Tokyo, Rome, Barcelona, Amsterdam, Venice, Athens, Istanbul, Moscow, Dubai, Cairo, Sydney, Rio de Janeiro, San Francisco, Beijing, Hong Kong, Singapore and Berlin.
- **Two new landscapes:** desert and jungle, chosen from the local climate.
- **6 languages:** French, English, Spanish, German, Italian and Portuguese.
- **Buttons:** the ↻ button is gone, because it stopped the others from working on the Home Screen. The weather reloads by itself.

![The 20 big cities in pixel art, each with its landmarks](apercu/villes.png)

**Already have version 1.0?** Download the two new files ([step 1](#step-1-download-the-two-files)), then give them to Claude in the chat where you made the widget, with this message:

```text
Update my Météo pixel widget with these two files.
Use them as they are, without changing the code or the design.
```

## What you will see

- **A landscape for each kind of place:** seaside, big city, mountains, countryside, desert, jungle, stadium, train station or airport, plus 20 big cities with their landmarks.
- **Light that follows the clock:** pink sunrise, blue day, orange sunset, starry night.
- **The actual weather:** sun, clouds, fog, rain, storm, snow or wind.
- **The temperature** in big pixel digits, with a chart of the day (except in the small size).
- **Buttons** to look at the other hours of the day.

## What you need

- An **iPhone or iPad** with **iOS / iPadOS 26.4 or later**. To check: *Settings › General › About*.
- The latest **Claude app** from the App Store.
- A **Claude Pro, Max or Ultra plan**: widgets are in beta and are not part of the free plan ([official details](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios)).

There is nothing to code and **no picture to download**: the widget fetches them by itself.

## Step-by-step installation

It takes a few minutes. If you get stuck, nothing is broken: you can start again as often as you like.

### Step 1: download the two files

On your iPhone, tap these two links one after the other:

- ⬇️ **[Download widget.js](https://github.com/AxelCorral/meteo-pixel-widget/releases/latest/download/widget.js)**
- ⬇️ **[Download widget.json](https://github.com/AxelCorral/meteo-pixel-widget/releases/latest/download/widget.json)**

If Safari asks you to confirm, tap **Download**. Both files land in the **Files** app, usually in the **Downloads** folder. You don't need to open them.

### Step 2: give them to Claude

1. Open the **Claude** app and start a **new chat**.
2. Tap **+**, choose to add files, then select `widget.js` and `widget.json`.
3. Copy this message and send it:

```text
Create this iPhone widget from the two attached files, widget.js and widget.json.
Use them as they are, without changing the code or the design.
```

4. Wait until Claude is done. A card with the widget appears in the chat.
5. Tap the card. If a button asks you to review or allow the widget, read what it asks for, then accept if you agree.

### Step 3: put it on your Home Screen

1. Open the Claude app once, so your iPhone gets the widget.
2. Touch and hold an empty spot on the Home Screen, then tap **Edit**.
3. Tap **Add Widget** and choose **Claude**.
4. Swipe to **Widgets** in the size you want. The large one looks best.
5. Tap **Add Widget**. A sheet opens: tap **Choose**, then **Météo pixel**.
6. Tap outside the sheet to close it.

### Step 4: allow your location

When the iPhone asks for your location, accept if you want the weather where you are. Rather not? No problem, just pick a city (see below).

🎉 That's it, well done!

## Pick a city or use your location

1. Touch and hold the widget.
2. Tap **Edit Widget**.
3. In the city field, called **Ville**:
   - **type a name**, for example `Biarritz`, to always see that city;
   - **leave it empty** to follow your location.

The **stadium, station and airport** scenes only appear with your location, when you are there. They cover major stadiums, 276 stations and 64 airports, **in France only**. For reliable results, turn on **Exact location** on the widget's page in the Claude app.

## Choose the language

The widget follows your iPhone's language. To change it: touch and hold the widget, tap **Edit Widget**, then **Langue** (language). If your iPhone's language is not on the list, the widget uses English.

## The buttons

| Button | What it does |
| --- | --- |
| **‹** and **›** | Show the hour before or after |
| **The hour** (in the middle) | Goes back to now |

The weather reloads by itself, about once an hour.

The small size only has the **›** button. Tap the text to go back to now.

## Something wrong?

**I can't find "Claude" in the list of widgets.**
Update the Claude app and check that you have iOS 26.4 or later. Then open the app once and try again. If "Require Face ID" is on for the Claude app, iOS hides its widgets.

**The widget says it isn't available for this account.**
Your Claude plan doesn't include widgets: you need Pro, Max or Ultra.

**"Météo pixel" is not among my widgets.**
Open the chat in the Claude app, tap the widget's card, accept what it asks for, then add the widget again.

**Claude changed the look, or says it can't do it.**
Start again in a new chat, with both files and the exact message from step 2.

**The widget says "City not found".**
Check the spelling, or try the nearest large city.

**It shows the wrong city.**
Check that Claude may use your location in *Settings › Privacy & Security › Location Services*. Otherwise, type the city yourself.

**The scene doesn't change right away when I move.**
That's normal: the widget reloads about once an hour.

**The landscape doesn't show.**
Check your internet connection and wait for the next reload, within the hour. If it lasts, the picture server may be down: please report it in this page's **Issues** tab.

**Tapping a button opens the Claude app.**
You probably have version 1.0: move to [version 1.1](#new-in-version-11). If it keeps happening, remove the widget from the Home Screen and add it again.

## Your privacy

- Your location, rounded to about 1 km, and the name of your city are sent to **Open-Meteo** to get the weather.
- To recognise a desert or a jungle, a location rounded to about 10 km may be sent to a **NASA** service.
- The comparison with big cities, stadiums, stations and airports happens **on your phone**.
- The pictures come from a **Vercel** server. It does not receive your location, but the picture's address names the kind of scene or the big city ("gare" or "paris", for example). Like any website, it sees your IP address.

## What is in this repository?

| Item | What it is for |
| --- | --- |
| `Meteo Pixel.js` | The widget for **Scriptable** (free on iPhone) |
| `android/` | The code of the **Android** app |
| `widget.js` and `widget.json` | The widget for **Claude** (paid plan) |
| `apercu/` | The pictures and videos |
| `images-source/` | For the curious: the code that draws every landscape |

## Credits

- Widget, landscapes and video **made with [Claude](https://claude.ai)**, by Anthropic. A personal project, not affiliated with Anthropic.
- Visual idea inspired by [Pixel Weather by chatcn](https://chatcn.dev/docs/components/pixel-weather). The landscapes were redrawn for this project.
- Weather data: [Open-Meteo.com](https://open-meteo.com/), CC BY 4.0 licence.
- Climate: [NASA POWER](https://power.larc.nasa.gov/).
- Train stations: [SNCF Open Data](https://ressources.data.sncf.com/), ODbL licence.
- Stadiums and airports: [Wikidata](https://www.wikidata.org/), plus Wikipedia for stadiums.
