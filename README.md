# Chirpy — TP3 : branchement au backend réel

Application React + TypeScript + Vite connectée au backend Express du cours.

## Prérequis

- Node.js récent et npm
- Le dépôt backend du cours : https://github.com/REACT2627/backend

## Démarrage

### 1. Lancer le backend

Dans un terminal séparé, à côté du dossier `chirpy` :

```bash
git clone https://github.com/REACT2627/backend.git chirpy-backend
cd chirpy-backend
npm install
```

Sous macOS/Linux :

```bash
DELAY_MS=400 npm run dev
```

Sous Windows PowerShell :

```powershell
$env:DELAY_MS=400; npm run dev
```

Le backend écoute sur `http://localhost:3001`.

### 2. Configurer le frontend

À la racine de ce dépôt, créez un fichier `.env.local` (ne le commitez jamais) :

```env
VITE_API_URL=http://localhost:3001
VITE_DEV_TOKEN=
```

Pour obtenir un token de développement, connectez Alice au backend :

```bash
curl.exe -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" -d "{\"username\":\"alice\",\"password\":\"alice123\"}"
```

Copiez la valeur du champ `token` dans `VITE_DEV_TOKEN`. Le client privilégie le token stocké dans `localStorage` sous la clé `chirpy.token`, puis utilise le token de développement en fallback. Redémarrez Vite après modification de `.env.local`.

### 3. Installer et démarrer

```bash
npm install
npm run dev
```

Pour vérifier le projet :

```bash
npm run build
npm run lint
```

## Implémentation TP3

- `src/api/client.ts` centralise les requêtes, l'URL et l'authentification.
- `src/hooks/usePosts.ts` charge le fil avec `useQuery` et transmet le signal d'annulation.
- `src/hooks/useCreatePost.ts` crée un post avec `useMutation` puis invalide `["posts"]`.
- `src/hooks/useToggleLike.ts` synchronise les likes avec le serveur et invalide le fil.
- TanStack Query Devtools est disponible en mode développement.

Le backend fourni expose actuellement la lecture du fil, la création et le like. Les exercices de suppression, édition et favoris ne sont pas branchés car les routes correspondantes ne sont pas présentes dans le backend fourni. Les abonnements restent un état local d'interface.
