// =====================================================================
//  DONNÉES DU TUTORIEL GIT / GITHUB
//  Ce fichier ne contient QUE du contenu (pas d'affichage).
//  Pour ajouter / modifier une étape, c'est ici qu'on travaille :
//  le composant GitStepper.vue se met à jour tout seul.
// =====================================================================

// Une ligne de commande : la commande à taper + son explication.
export type Commande = {
    cmd: string; // ce qu'on tape dans le terminal
    commentaire: string; // ce que fait la commande (affiché après le #)
};

// Une étape du stepper.
export type Etape = {
    titre: string; // titre court affiché à côté du numéro
    phase: string; // groupe de l'étape (petite étiquette)
    description: string; // explication en une ou deux phrases
    commandes: Commande[]; // liste des commandes (peut être vide)
    navigateur?: string[]; // actions à faire sur github.com (optionnel, d'où le "?")
};

// La liste ordonnée des étapes : de la liaison VS Code ↔ GitHub
// jusqu'à la pull request finale dev → main.
export const etapesGit: Etape[] = [
    {
        titre: 'Configurer son identité',
        phase: 'Installation',
        description:
            'À faire une seule fois par ordinateur. Ce nom et cet email apparaissent dans chaque commit.',
        commandes: [
            { cmd: 'git config --global user.name "Prénom Nom"', commentaire: 'nom affiché dans les commits' },
            { cmd: 'git config --global user.email "email@github.com"', commentaire: "email du compte GitHub (relie les commits au profil)" },
            { cmd: 'git config --global init.defaultBranch main', commentaire: 'la branche de départ s’appellera main' },
            { cmd: 'git config --global --list', commentaire: 'vérifie ce qui est enregistré' },
        ],
    },
    {
        titre: 'Créer le dépôt sur GitHub',
        phase: 'Installation',
        description:
            'Le dépôt doit être totalement vide, sinon le premier envoi sera refusé.',
        commandes: [],
        navigateur: [
            'github.com → bouton « New »',
            'Choisir un nom de dépôt',
            'Ne rien cocher : pas de README, pas de .gitignore, pas de licence',
            'Copier l’adresse HTTPS du dépôt',
        ],
    },
    {
        titre: 'Initialiser Git',
        phase: 'Création du dépôt',
        description: 'Transforme le dossier du projet en dépôt Git (crée le dossier caché .git).',
        commandes: [
            { cmd: 'git init', commentaire: 'transforme le dossier en projet Git' },
            { cmd: 'git branch -M main', commentaire: 's’assure que la branche s’appelle main' },
        ],
    },
    {
        titre: 'Relier le projet à GitHub',
        phase: 'Création du dépôt',
        description: '« origin » est le surnom donné au dépôt GitHub.',
        commandes: [
            { cmd: 'git remote add origin <URL>', commentaire: 'relie le dossier local au dépôt GitHub' }
        ],
    },
    {
        titre: 'Vérifier les fichiers',
        phase: 'Premier envoi',
        description:
            'Avant tout commit : vendor/, node_modules/ et .env ne doivent pas apparaître (ils sont exclus par .gitignore).',
        commandes: [{ cmd: 'git status', commentaire: 'où suis-je ? qu’est-ce qui a changé ?' }],
    },
    {
        titre: 'Premier commit',
        phase: 'Premier envoi',
        description:
            'add : working directory → stage. commit : stage → historique local.',
        commandes: [
            { cmd: 'git add .', commentaire: 'ajoute tout le projet (premier commit uniquement)' },
            { cmd: 'git commit -m "chore: projet initial"', commentaire: 'enregistre dans l’historique avec un message' },
        ],
    },
    {
        titre: 'Envoyer main sur GitHub',
        phase: 'Premier envoi',
        description: 'Au premier envoi, une fenêtre de connexion GitHub peut s’ouvrir : la valider.',
        commandes: [
            { cmd: 'git push -u origin main', commentaire: 'envoie main ; -u mémorise le lien' },
        ],
    },
    {
        titre: 'Créer la branche dev',
        phase: 'Premier envoi',
        description: 'dev rassemble les features terminées. On ne travaille jamais directement sur main.',
        commandes: [
            { cmd: 'git switch -c dev', commentaire: 'crée dev et se place dessus' },
            { cmd: 'git push -u origin dev', commentaire: 'envoie dev sur GitHub' },
            { cmd: 'git branch -a', commentaire: 'liste toutes les branches (* = branche actuelle)' },
        ],
    },
    {
        titre: 'Créer une branche feature',
        phase: 'Cycle feature',
        description: 'Une branche par nouveauté, créée depuis un dev à jour, AVANT de modifier le code.',
        commandes: [
            { cmd: 'git switch dev', commentaire: 'va sur dev' },
            { cmd: 'git pull', commentaire: 'récupère les nouveautés de GitHub' },
            { cmd: 'git switch -c feat/nom-feature', commentaire: 'crée la branche de travail et s’y place' },
        ],
    },
    {
        titre: 'Enregistrer son travail',
        phase: 'Cycle feature',
        description: 'Ajouter les fichiers un par un, vérifier, puis commiter.',
        commandes: [
            { cmd: 'git add chemin/du/fichier', commentaire: 'ajoute un fichier précis' },
            { cmd: 'git status', commentaire: 'vérifie : seulement les bons fichiers en vert' },
            { cmd: 'git commit -m "feat: description"', commentaire: 'enregistre avec un message' },
        ],
    },
    {
        titre: 'Envoyer la feature',
        phase: 'Cycle feature',
        description: 'La branche apparaît sur GitHub, prête pour la pull request.',
        commandes: [
            { cmd: 'git push -u origin feat/nom-feature', commentaire: 'envoie la branche sur GitHub' },
        ],
    },
    {
        titre: 'Pull request feature → dev',
        phase: 'Cycle feature',
        description: 'La fusion se fait sur GitHub, pas dans le terminal.',
        commandes: [],
        navigateur: [
            'Bouton « Compare & pull request »',
            'Vérifier : base = dev ← compare = feat/nom-feature',
            'Create pull request → relire « Files changed »',
            'Merge pull request → attendre l’étiquette violette « Merged »',
        ],
    },
    {
        titre: 'Nettoyer',
        phase: 'Cycle feature',
        description: 'Une fois la branche fusionnée, on la supprime partout.',
        commandes: [
            { cmd: 'git switch dev', commentaire: 'quitte la branche à supprimer' },
            { cmd: 'git pull', commentaire: 'récupère la fusion dans dev local' },
            { cmd: 'git branch -d feat/nom-feature', commentaire: 'supprime la branche locale (jamais -D)' },
            { cmd: 'git push origin --delete feat/nom-feature', commentaire: 'supprime la branche sur GitHub' },
            { cmd: 'git fetch --prune', commentaire: 'retire les branches fantômes de la liste' },
        ],
    },
    {
        titre: 'Pull request dev → main',
        phase: 'Livraison',
        description: 'Quand dev est stable, on livre dans main. Ne pas supprimer dev ensuite.',
        commandes: [
            { cmd: 'git switch main', commentaire: 'après le merge sur GitHub : va sur main' },
            { cmd: 'git pull', commentaire: 'main local = main GitHub' },
        ],
        navigateur: [
            'New pull request : base = main ← compare = dev',
            'Create pull request → Merge pull request',
            'Refuser « Delete branch » : dev est permanente',
        ],
    },
];