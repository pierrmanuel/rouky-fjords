# Rouky — Cap sur les fjords
### Application du voyage · 4 au 23 août 2026

Application web installable (PWA). Une fois installée sur le téléphone,
**elle fonctionne entièrement hors ligne** — ce qui est indispensable sur
le plateau de la Snøvegen, autour du lac Femund et dans plusieurs vallées
du Sognefjord, où il n'y a aucun réseau.

---

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'application : interface, navigation, calculs |
| `data.js` | **Tout le contenu** : 20 journées, 30 recettes, lexique, listes, urgences |
| `sw.js` | Le service worker : met l'application en cache pour l'usage hors ligne |
| `manifest.webmanifest` | Nom, couleurs, icônes — ce qui la rend installable |
| `icon-192.png` `icon-512.png` `icon-maskable.png` | Icônes de l'écran d'accueil |

**Pour modifier le contenu, il suffit d'éditer `data.js`.** C'est du texte,
structuré ligne par ligne, sans rien d'obscur.

---

## Ce que contient l'application

- **Aujourd'hui** — détecte la date et ouvre la bonne journée. Avant le départ,
  affiche le compte à rebours.
- **Étapes** — les vingt journées, avec roadbook horaire, randonnée du jour,
  quatre bivouacs par soir, plan B météo, et un champ de notes enregistré.
- **Cuisine** — les trente recettes sans viande, filtrables par catégorie,
  par temps (≤ 15 min) et par nombre de feux.
- **Outils** — quatre checklists à cocher (116 cases, cochage conservé),
  budget prévu/dépensé jour par jour, lexique trilingue avec recherche,
  décodage des noms de lieux.
- **SOS** — les numéros d'urgence **en appel direct d'un doigt**, ce qu'il faut
  dire dans l'ordre, et les fiches bœuf musqué, élan, tiques, hypothermie,
  choc thermique, tunnel, sirènes d'Åkneset.

Les cases cochées, les notes et les dépenses sont enregistrées sur le téléphone.
Elles survivent à la fermeture de l'application.

---

## L'installer sur le téléphone

Il faut d'abord la mettre en ligne : une application installable ne peut pas
fonctionner depuis un fichier local. Comptez dix minutes.

### Étape 1 — Mettre les fichiers en ligne

**Option A · Vercel par glisser-déposer** (le plus rapide)

1. Aller sur **vercel.com**, se connecter.
2. Sur le tableau de bord : **Add New… → Project → Deploy** puis, en bas,
   le lien **"Deploy from a folder"** ou l'onglet de dépôt direct.
3. Glisser le dossier entier (les 7 fichiers).
4. Vercel donne une adresse du type `rouky-fjords.vercel.app`.

**Option B · GitHub + Vercel** (mieux pour modifier ensuite)

1. Créer un dépôt sur github.com, par exemple `rouky-fjords`, en **public**.
2. Y téléverser les 7 fichiers (bouton *Add file → Upload files*).
3. Sur Vercel : **Add New → Project → Import** le dépôt → **Deploy**.
4. Ensuite, chaque modification poussée sur GitHub met le site à jour toute seule.

**Option C · GitHub Pages, sans Vercel**

1. Dépôt public sur GitHub avec les 7 fichiers.
2. *Settings → Pages → Source: Deploy from a branch → main → / (root)* → *Save*.
3. L'adresse `https://VOTRE-NOM.github.io/rouky-fjords/` est active en une minute.

> ⚠️ Dans tous les cas l'adresse doit être en **https**. Le service worker
> — donc le fonctionnement hors ligne — ne s'active pas en http.

### Étape 2 — Installer sur l'iPhone

1. Ouvrir l'adresse **dans Safari** (pas Chrome : sur iOS, seul Safari sait installer).
2. Toucher le bouton **Partager** (le carré avec la flèche, en bas).
3. Faire défiler et choisir **« Sur l'écran d'accueil »**.
4. Renommer en *Rouky* si besoin, puis **Ajouter**.
5. L'icône apparaît sur l'écran d'accueil. **Ouvrir l'application une fois
   avec du réseau** : c'est à ce moment qu'elle se met en cache.

### Étape 2 bis — Installer sur Android

1. Ouvrir l'adresse dans **Chrome**.
2. Une bannière *« Installer l'application »* apparaît en bas — la toucher.
   Sinon : menu ⋮ → **Installer l'application** (ou *Ajouter à l'écran d'accueil*).
3. Ouvrir une fois avec du réseau pour la mise en cache.

### Étape 3 — Vérifier que le hors ligne fonctionne

Avant de partir, **mettre le téléphone en mode avion et ouvrir l'application.**
Tout doit s'afficher : les vingt journées, les recettes, le lexique, les urgences.
Si c'est le cas, elle tiendra sur la Snøvegen.

---

## Modifier le contenu

Ouvrir `data.js` dans un éditeur de texte.

- Une journée = un bloc `{n:7, date:"…", titre:"…", road:[…], bivouacs:[…]}`.
- Dans `road`, chaque ligne est `["heure", km, "texte", 1]` — le `1` final,
  facultatif, met la ligne en évidence.
- Dans `bivouacs`, `r:1` marque l'option retenue.
- Une recette = un bloc avec `min` (minutes), `feux`, `cout` (euros).

Après modification : renvoyer le fichier en ligne, puis **fermer et rouvrir
l'application deux fois** — le service worker met une visite à se rafraîchir.
Pour forcer, incrémenter `rouky-v1` en `rouky-v2` en haut de `sw.js`.

---

## Tester sur l'ordinateur avant de publier

Dans le dossier, en ligne de commande :

```
python3 -m http.server 8080
```

puis ouvrir `http://localhost:8080` dans un navigateur.
Pour voir le rendu téléphone : outils de développement → mode appareil mobile.

---

*Les prix, horaires et réglementations datent du printemps 2026.
Les champs de notes et de dépenses sont là pour écrire les vrais chiffres à côté.*
