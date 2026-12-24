# Météo pixel 🌅

**Un widget météo en pixel art pour iPhone, dont le paysage change avec l'heure, le temps et l'endroit où tu es.**

🇫🇷 Français ci-dessous · 🇬🇧 [English version](#english)

![Dix aperçus du widget : plage, campagne, montagne, gare, ville, stade et aéroport, de jour, de nuit et sous l'orage](apercu/apercu.png)

▶️ **[Voir la vidéo de démo (37 s)](apercu/demo.mp4)**

> Les images et la vidéo sont des démonstrations : la météo affichée y est inventée, et sur ton iPhone le paysage est une image fixe qui change au fil des heures.

---

## Ce que tu verras

- **Un paysage selon le lieu :** bord de mer, grande ville, montagne, campagne, stade, gare ou aéroport.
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

## Les boutons

| Bouton | Ce qu'il fait |
| --- | --- |
| **‹** et **›** | Montrent l'heure d'avant ou d'après |
| **L'heure** (au milieu) | Revient à maintenant |
| **↻** | Recharge la météo |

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
Touche **↻**, et vérifie que la position est autorisée pour Claude dans *Réglages › Confidentialité et sécurité › Service de localisation*. Sinon, écris la ville à la main.

**Le décor ne change pas tout de suite quand je me déplace.**
C'est normal : le widget se recharge environ une fois par heure. Touche **↻** pour aller plus vite.

**Le paysage ne s'affiche pas.**
Vérifie ta connexion internet, puis touche **↻**. Si ça dure, le serveur d'images est peut-être indisponible : signale-le dans l'onglet **Issues** de cette page.

**Quand je touche un bouton, l'app Claude s'ouvre.**
Vise bien le rond du bouton. Si ça continue, supprime le widget de l'écran d'accueil et ajoute-le de nouveau.

## Et sur Android ?

🤖 **Bientôt !** Une version Android est prévue. Elle n'est pas encore prête : les fichiers actuels sont faits pour iPhone et iPad.

Une différence à connaître : sur Android, les widgets Claude n'ont pas accès à la position. Tu choisiras donc ta ville, et les décors stade, gare et aéroport ne s'afficheront pas tout seuls.

## Ta vie privée

- Ta position, arrondie à environ 1 km, et le nom de ta ville sont envoyés à **Open-Meteo** pour obtenir la météo.
- La comparaison avec les stades, gares et aéroports se fait **sur ton iPhone**.
- Les images viennent d'un serveur **Vercel**. Il ne reçoit pas ta position, mais l'adresse de l'image indique le type de décor (« gare », par exemple). Comme tout site, il voit ton adresse IP.

## Que contient ce dépôt ?

| Élément | À quoi ça sert |
| --- | --- |
| `widget.js` et `widget.json` | Le widget : **les deux seuls fichiers dont tu as besoin** |
| `apercu/` | L'image et la vidéo de démo |
| `images-source/` | Pour les curieux : le code qui dessine tous les paysages |

## Crédits

- Widget, paysages et vidéo **réalisés avec [Claude](https://claude.ai)**, d'Anthropic. Projet personnel, sans lien officiel avec Anthropic.
- Idée visuelle inspirée de [Pixel Weather, de chatcn](https://chatcn.dev/docs/components/pixel-weather). Les paysages ont été redessinés pour ce projet.
- Données météo : [Open-Meteo.com](https://open-meteo.com/), licence CC BY 4.0.
- Gares : [SNCF Open Data](https://ressources.data.sncf.com/), licence ODbL.
- Stades et aéroports : [Wikidata](https://www.wikidata.org/), et Wikipédia pour les stades.

---

<a id="english"></a>

# Pixel Weather 🌅 (English)

**A pixel-art weather widget for iPhone. Its landscape changes with the time of day, the weather and where you are.**

▶️ **[Watch the demo video (37 s)](apercu/demo.mp4)**

> The pictures and the video are demos: the weather in them is made up, and on your iPhone the landscape is a still picture that changes through the day. The widget's own text is in French.

## What you will see

- **A landscape for each kind of place:** seaside, big city, mountains, countryside, stadium, train station or airport.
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
3. In the city field:
   - **type a name**, for example `Biarritz`, to always see that city;
   - **leave it empty** to follow your location.

The **stadium, station and airport** scenes only appear with your location, when you are there. They cover major stadiums, 276 stations and 64 airports, **in France only**. For reliable results, turn on **Exact location** on the widget's page in the Claude app.

## The buttons

| Button | What it does |
| --- | --- |
| **‹** and **›** | Show the hour before or after |
| **The hour** (in the middle) | Goes back to now |
| **↻** | Reloads the weather |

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

**The widget says "Ville introuvable" (city not found).**
Check the spelling, or try the nearest large city.

**It shows the wrong city.**
Tap **↻**, and check that Claude may use your location in *Settings › Privacy & Security › Location Services*. Otherwise, type the city yourself.

**The scene doesn't change right away when I move.**
That's normal: the widget reloads about once an hour. Tap **↻** to speed it up.

**The landscape doesn't show.**
Check your internet connection, then tap **↻**. If it lasts, the picture server may be down: please report it in this page's **Issues** tab.

**Tapping a button opens the Claude app.**
Aim for the round button. If it keeps happening, remove the widget from the Home Screen and add it again.

## What about Android?

🤖 **Coming soon!** An Android version is planned. It is not ready yet: the current files are made for iPhone and iPad.

One difference to know about: on Android, Claude widgets can't use your location. So you will pick your city, and the stadium, station and airport scenes won't show up by themselves.

## Your privacy

- Your location, rounded to about 1 km, and the name of your city are sent to **Open-Meteo** to get the weather.
- The comparison with stadiums, stations and airports happens **on your iPhone**.
- The pictures come from a **Vercel** server. It does not receive your location, but the picture's address names the kind of scene ("gare", for example). Like any website, it sees your IP address.

## What is in this repository?

| Item | What it is for |
| --- | --- |
| `widget.js` and `widget.json` | The widget: **the only two files you need** |
| `apercu/` | The demo picture and video |
| `images-source/` | For the curious: the code that draws every landscape |

## Credits

- Widget, landscapes and video **made with [Claude](https://claude.ai)**, by Anthropic. A personal project, not affiliated with Anthropic.
- Visual idea inspired by [Pixel Weather by chatcn](https://chatcn.dev/docs/components/pixel-weather). The landscapes were redrawn for this project.
- Weather data: [Open-Meteo.com](https://open-meteo.com/), CC BY 4.0 licence.
- Train stations: [SNCF Open Data](https://ressources.data.sncf.com/), ODbL licence.
- Stadiums and airports: [Wikidata](https://www.wikidata.org/), plus Wikipedia for stadiums.
