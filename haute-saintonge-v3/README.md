# Les Chroniques de Haute-Saintonge — V3

Version V3 plus premium : interface moderne, carte vivante, pions visibles, cartes collector, gazette, village évolutif et mode démo local.

## Lancer en local

```bash
npm install
npm run dev
```

## Déployer sur Netlify

1. Envoyer ce dossier dans un dépôt GitHub.
2. Dans Netlify : Add new site > Import from Git.
3. Build command : `npm run build`
4. Publish directory : `dist`

Le fichier `netlify.toml` est déjà présent.

## Prochaine étape Supabase

La V3 fonctionne en mode démo local. Pour synchroniser tous les ordinateurs :
- créer un projet Supabase ;
- ajouter les tables `players`, `cards`, `gifts`, `events`, `village_state` ;
- remplacer l'état local React par des subscriptions temps réel Supabase.
