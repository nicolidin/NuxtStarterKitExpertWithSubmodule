# NuxtStarterKitExpertWithSubmodule

Starter kit Nuxt Expert consommant la lib Vue **`vue-lib-submodule-kit`** en **submodule Git** — imports directs sur les **sources** via `@vueLibExo/…`.

Voir **`GIT_SUBMODULE_SIMPLE.md`** pour le workflow submodule.

## Prérequis

1. **Strapi** — repo séparé, cloné à côté du host Nuxt.
2. **Variables d’environnement** — copier `.env.dist` vers `.env` (Auth0, session, Strapi).

## Installation

```bash
git clone --recurse-submodules git@github.com:nicolidin/NuxtStarterKitExpertWithSubmodule.git
cd NuxtStarterKitExpertWithSubmodule
yarn install
```

## Démarrage

```bash
# Terminal 1 — Strapi (repo séparé)
cd ../Strapi
npm install && npm run develop

# Terminal 2 — Nuxt
cd NuxtStarterKitExpertWithSubmodule
yarn dev
```

## Lib submodule

| Élément | Valeur |
|---------|--------|
| Chemin | `submodule/vue-lib-submodule-kit/` |
| Remote | `git@github.com:nicolidin/vue-lib-submodule-kit.git` |
| Alias | `@vueLibExo/` → `submodule/vue-lib-submodule-kit/src/` |
| Même lib que | `VueFormationExpertHostKit` (formation Vue Expert) |

## Scripts

| Script | Description |
|--------|-------------|
| `yarn dev` | Serveur de dev |
| `yarn build` | Build production |
