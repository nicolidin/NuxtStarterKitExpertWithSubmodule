# Submodule Git : rappel minimal

## Ce que tu as

- **Repo host** : ce dossier `NuxtStarterKitExpertWithSubmodule`.
- **Repo lib** : cloné sous `submodule/vue-lib-submodule-kit` (référence Git vers le dépôt lib).

Le fichier **`.gitmodules`** à la racine du host indique l’URL et le chemin du submodule.

## Cloner le host (avec la lib)

```bash
git clone --recurse-submodules git@github.com:nicolidin/NuxtStarterKitExpertWithSubmodule.git
cd NuxtStarterKitExpertWithSubmodule
yarn install
```

Si tu as déjà cloné **sans** `--recurse-submodules` :

```bash
cd NuxtStarterKitExpertWithSubmodule
git submodule update --init --recursive
yarn install
```

## Vérifier que le submodule est bien là

```bash
git submodule status
ls submodule/vue-lib-submodule-kit/package.json
```

## Mettre à jour la lib

```bash
cd submodule/vue-lib-submodule-kit
git pull origin master
cd ../..
git add submodule/vue-lib-submodule-kit
git commit -m "Bump submodule vue-lib-submodule-kit"
```
