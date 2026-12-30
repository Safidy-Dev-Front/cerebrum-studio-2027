# Cerebrum Studio — site 2027

Site vitrine de Cerebrum Studio, développé avec Next.js (App Router, TypeScript).

## Démarrer

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Stack

| Rôle | Paquet |
| --- | --- |
| Framework | `next`, `react`, `react-dom` |
| Animations | `gsap` + `@gsap/react` (ScrollTrigger et SplitText enregistrés dans `lib/gsap.ts`) |
| Défilement fluide | `lenis` (synchronisé avec ScrollTrigger dans `components/providers/SmoothScroll.tsx`) |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei` |
| Styles | `sass` (SCSS modules + `styles/`) |
| Utilitaire | `clsx` pour combiner les classes |

## Structure

```
app/
  layout.tsx           Polices, métadonnées, défilement fluide
  page.tsx             Page d'accueil (hero de départ)
  page.module.scss
components/
  providers/SmoothScroll.tsx
  three/HeroScene.tsx  Charge la scène 3D côté navigateur seulement
  three/HeroCanvas.tsx Scène Three.js de départ
lib/
  gsap.ts              Import unique de GSAP et de ses plugins
styles/
  _variables.scss      Couleurs, espacements, points de rupture
  _mixins.scss         up(), fluid(), reduced-motion
  _abstracts.scss      Point d'entrée : @use "abstracts" as *;
  globals.scss         Reset et styles globaux
```

Dans un fichier `.module.scss`, importer les variables et mixins avec :

```scss
@use "abstracts" as *;
```

Pour les animations, importer GSAP depuis `@/lib/gsap` plutôt que depuis `gsap` directement, pour que les plugins soient enregistrés.
