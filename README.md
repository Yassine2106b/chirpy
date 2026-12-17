# Chirpy — TP4 : pages et authentification

Application React + TypeScript + Vite, connectée au backend Express du cours, avec React Router et session utilisateur.

## Prérequis

- Node.js 22+ et npm
- Backend du cours : [REACT2627/backend](https://github.com/REACT2627/backend)

## Démarrage

### 1. Backend

```powershell
cd chirpy-backend
$env:CORS_ORIGIN="http://localhost:5174"   # si Vite utilise 5174 au lieu de 5173
$env:DELAY_MS=400
npm.cmd run dev
```

### 2. Frontend

Créez `.env.local` (non versionné) :

```env
VITE_API_URL=http://localhost:3001
```

Plus de `VITE_DEV_TOKEN` : connectez-vous via `/login` (`alice` / `alice123`).

```powershell
cd chirpy
npm.cmd run dev
```

Ouvrez l’URL affichée par Vite (souvent `http://localhost:5173` ou `5174`).

### 3. Vérification

```bash
npm run build
npm run lint
```

## Routes

| URL | Page |
|-----|------|
| `/feed` | Fil (protégée) |
| `/login` | Connexion |
| `/register` | Inscription |
| `/profile/:username` | Profil (protégée) |

## Implémentation TP4

- **React Router** (`react-router`) : `BrowserRouter`, routes, `ProtectedRoute`, `GuestRoute`
- **`AuthProvider`** : `useReducer`, session `/auth/me`, `login` / `register` / `logout`, cache TanStack vidé à la connexion
- **Token** : `localStorage` (`chirpy.token`), lu à chaque appel dans `apiFetch`
- **TP3** conservé : TanStack Query, hooks posts / création / like

Comptes seed : `alice` / `alice123`, `bob` / `bob123`, `charlie` / `charlie123`.