# Learn GitHub

Tutoriel  pour apprendre le cycle Git / GitHub, de la liaison VS Code ↔ GitHub jusqu'à la pull request `dev` → `main`.

Chaque étape affiche les commandes à taper sous la forme `commande   # explication`, avec un bouton pour les copier.

## Fonctionnalités

- Stepper vertical de 14 étapes (installation, premier envoi, cycle feature, livraison)
- Copie d'une commande en un clic
- Actions à faire sur github.com signalées à part
- Modale récapitulant les types de commit (`feat`, `fix`, `chore`…)

## Technologies

- Laravel 13 (PHP)
- Vue 3 + TypeScript, via Inertia
- Tailwind CSS


## Prérequis

- PHP 8.4 ou plus et Composer
- Node.js 20 ou plus
- Git

## Installation

```powershell
git clone https://github.com/alexis-nauleau/learn-github.git
cd learn-github
composer install
npm install
Copy-Item .env.example .env
php artisan key:generate
php artisan migrate
```

> Sous macOS / Linux, remplacer `Copy-Item .env.example .env` par `cp .env.example .env`.

## Lancer le projet

```powershell
composer run dev
```

Le navigateur s'ouvre sur http://127.0.0.1:8000/tutoriel.

## Où modifier quoi

| Fichier | Rôle |
|---|---|
| `resources/js/data/etapesGit.ts` | Contenu des étapes et des types de commit (c'est ici qu'on ajoute une étape) |
| `resources/js/components/GitStepper.vue` | Affichage du stepper |
| `resources/js/components/ModaleConventionsCommit.vue` | Modale des types de commit |
| `resources/js/pages/Tutoriel.vue` | Page qui assemble le tout |
| `routes/web.php` | Route `/tutoriel` |

## Organisation des branches

| Branche | Rôle |
|---|---|
| `main` | Version stable. Ne reçoit du code que par pull request depuis `dev`. |
| `dev` | Intégration des fonctionnalités terminées. |
| `feat/…`, `fix/…`, `docs/…` | Une branche par modification, créée depuis `dev`, fusionnée par pull request puis supprimée. |

Les messages de commit suivent la convention [Conventional Commits](https://www.conventionalcommits.org/fr/) : `feat:`, `fix:`, `docs:`, `chore:`…

