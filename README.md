# La Maison des Embruns — Template gîte

Site vitrine d'une page pour un gîte en bord de mer. Template statique HTML/SCSS/JS vanilla, sans dépendance.

## Structure

```
gite_fictif/
├── index.html              ← Page principale (sémantique HTML5)
├── css/
│   └── main.css            ← CSS compilé (généré depuis scss/)
├── scss/
│   ├── main.scss           ← Point d'entrée — importe tous les partials
│   ├── _variables.scss     ← Couleurs, fonts, breakpoints, espacements
│   ├── _base.scss          ← Reset, typographie, boutons, animations
│   ├── _nav.scss           ← Navigation fixe
│   ├── _hero.scss          ← Section héro plein écran
│   ├── _parallax.scss      ← Bandeaux parallaxe + stats
│   ├── _sections.scss      ← Présentation, galerie, services
│   ├── _tarifs.scss        ← Grille de tarifs par saison
│   ├── _contact.scss       ← Formulaire de réservation
│   └── _footer.scss        ← Pied de page
└── js/
    ├── nav.js              ← Classe scrolled sur la nav
    ├── parallax.js         ← Effet parallaxe au scroll
    └── reveal.js           ← Animations d'apparition (IntersectionObserver)
```

## Démarrage

### Prérequis
- [Sass](https://sass-lang.com/install) installé globalement

### Compiler le SCSS
```bash
# Une seule fois
sass scss/main.scss css/main.css

# En mode watch (recompile à chaque sauvegarde)
sass --watch scss/main.scss css/main.css
```

Puis ouvrir `index.html` dans un navigateur.

## Personnalisation

### Remplacer les images
Les URLs Unsplash dans `index.html` sont des placeholders. Remplacez-les par vos propres photos :
1. Déposez vos images dans un dossier `images/`
2. Remplacez les `src="https://images.unsplash.com/..."` par `src="images/votre-photo.jpg"`

### Modifier les couleurs
Toutes les couleurs sont dans `scss/_variables.scss`. Modifiez `$color-ocean`, `$color-gold`, etc., puis recompilez.

### Modifier les textes
Tout le contenu est dans `index.html`. Recherchez et remplacez :
- `La Maison des Embruns` → nom de votre gîte
- L'adresse, le téléphone, l'e-mail
- Les descriptions, tarifs, services

## Améliorations possibles
- Ajouter un calendrier de disponibilités (ex. Airbnb API, Cal.com)
- Connecter le formulaire à un service d'e-mail (Formspree, EmailJS)
- Activer GitHub Pages pour l'hébergement gratuit
