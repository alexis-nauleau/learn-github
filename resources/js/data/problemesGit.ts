import type { Commande } from '@/data/etapesGit';

export type Probleme = {
    symptome: string; 
    message?: string; 
    cause: string; 
    commandes: Commande[]; 
    conseil?: string; 
};
export const problemesGit: Probleme[] = [
    {
        symptome: 'Le push est refusé',
        message: '! [rejected] main -> main (fetch first)',
        cause: 'GitHub contient des commits que tu n’as pas en local (ex. un README créé sur le site).',
        commandes: [
            { cmd: 'git pull', commentaire: 'récupère et fusionne ce qui manque' },
            { cmd: 'git push', commentaire: 'renvoie, cette fois accepté' },
        ],
    },
    {
        symptome: 'GitHub dit qu’il n’y a rien à comparer',
        message: 'There isn’t anything to compare. dev and ma-branche are identical.',
        cause: 'Le commit n’a pas été fait (fichier non ajouté, non enregistré, ou mauvais nom de fichier) : la branche est vide.',
        commandes: [
            { cmd: 'git status', commentaire: 'le fichier apparaît-il en rouge (non ajouté) ?' },
            { cmd: 'git add chemin/du/fichier', commentaire: 'l’ajoute' },
            { cmd: 'git commit -m "type: message"', commentaire: 'crée enfin le commit' },
            { cmd: 'git push', commentaire: 'l’envoie : la comparaison n’est plus vide' },
        ],
    },
    {
        symptome: 'git add n’ajoute pas mon fichier',
        message: 'Untracked files: readme.md',
        cause: 'Le nom tapé ne correspond pas au vrai nom (majuscules / minuscules : README.md ≠ readme.md).',
        commandes: [
            { cmd: 'Rename-Item readme.md temp.md', commentaire: 'Windows refuse un renommage qui ne change que la casse…' },
            { cmd: 'Rename-Item temp.md README.md', commentaire: '… d’où le passage par un nom temporaire' },
            { cmd: 'git add README.md', commentaire: 'le nom correspond maintenant' },
        ],
    },
    {
        symptome: 'La branche refuse d’être supprimée',
        message: 'error: the branch \'feat/xxx\' is not fully merged',
        cause: 'Sécurité de Git : la branche contient des commits absents de la branche actuelle. La pull request n’est sans doute pas fusionnée.',
        commandes: [
            { cmd: 'git switch dev', commentaire: 'se placer sur dev' },
            { cmd: 'git pull', commentaire: 'récupérer la fusion faite sur GitHub' },
            { cmd: 'git branch -d feat/xxx', commentaire: 'réessayer : ça passe si la PR est « Merged »' },
        ],
        conseil: 'Vérifie l’étiquette violette « Merged » sur GitHub. Ne force pas avec -D : tu perdrais ton travail.',
    },
    {
        symptome: 'J’ai codé sur dev au lieu d’une branche feature',
        cause: 'La branche feature n’a pas été créée avant de modifier le code. Tant que rien n’est commité, ce n’est pas grave.',
        commandes: [
            { cmd: 'git switch -c feat/ma-feature', commentaire: 'les modifications non commitées suivent dans la nouvelle branche' },
            { cmd: 'git status', commentaire: 'vérifie : tes fichiers sont bien là' },
        ],
    },
    {
        symptome: 'J’ai commité sur dev par erreur (pas encore poussé)',
        cause: 'Le commit est sur dev local au lieu d’une branche feature.',
        commandes: [
            { cmd: 'git branch feat/ma-feature', commentaire: 'crée une branche qui garde le commit' },
            { cmd: 'git reset --hard origin/dev', commentaire: '⚠ remet dev comme sur GitHub (le commit reste dans feat/ma-feature)' },
            { cmd: 'git switch feat/ma-feature', commentaire: 'reprend le travail sur la bonne branche' },
        ],
        conseil: 'Fais bien la 1re commande AVANT la 2e, sinon le commit est perdu.',
    },
    {
        symptome: 'J’ai ajouté un fichier par erreur',
        message: 'Le fichier apparaît en vert dans git status',
        cause: 'git add a mis le fichier dans le stage, il partirait au prochain commit.',
        commandes: [{ cmd: 'git restore --staged chemin/du/fichier', commentaire: 'le retire du stage (le fichier n’est pas supprimé)' }],
    },
    {
        symptome: 'Mon message de commit est faux',
        cause: 'Faute de frappe ou mauvais type (feat au lieu de fix…).',
        commandes: [{ cmd: 'git commit --amend -m "fix: bon message"', commentaire: 'remplace le message du dernier commit' }],
        conseil: 'Seulement si le commit n’est PAS encore poussé. Après un push, laisse-le tel quel.',
    },
    {
        symptome: 'Conflit pendant un pull',
        message: 'CONFLICT (content): Merge conflict in fichier.vue',
        cause: 'Deux branches ont modifié la même ligne. Git ne peut pas choisir à ta place.',
        commandes: [
            { cmd: 'git status', commentaire: 'liste les fichiers en conflit' },
            { cmd: 'git add fichier.vue', commentaire: 'après correction dans VS Code : marque comme résolu' },
            { cmd: 'git commit -m "fix: résolution du conflit"', commentaire: 'termine la fusion' },
        ],
        conseil: 'Dans VS Code, clique « Accept Current », « Accept Incoming » ou « Accept Both » au-dessus du conflit.',
    },
    {
        symptome: 'Git ne trouve pas le dépôt',
        message: 'fatal: not a git repository',
        cause: 'Le terminal n’est pas dans le dossier du projet.',
        commandes: [
            { cmd: 'cd F:\\Projets\\learn-github', commentaire: 'va dans le dossier du projet (adapte le chemin)' },
            { cmd: 'git status', commentaire: 'vérifie que Git répond' },
        ],
    },
    {
        symptome: 'Le lien vers GitHub existe déjà',
        message: 'error: remote origin already exists.',
        cause: 'git remote add a déjà été fait une fois.',
        commandes: [
            { cmd: 'git remote -v', commentaire: 'affiche l’adresse actuelle' },
            { cmd: 'git remote set-url origin <URL>', commentaire: 'la remplace si elle est fausse' },
        ],
    },    {
        symptome: 'J’ai ouvert une pull request vers main au lieu de dev (pas encore fusionnée)',
        cause: 'La base de la pull request était « main ». GitHub propose la branche par défaut du dépôt, souvent main.',
        commandes: [],
        conseil: 'Sur GitHub, ouvre la pull request et clique « Close pull request ». Rien n’est arrivé dans main. Recrée-la ensuite avec base = dev.',
    },
    {
        symptome: 'J’ai fusionné une pull request dans main au lieu de dev',
        message: 'Merged … into main (au lieu de dev)',
        cause: 'main contient maintenant des commits que dev n’a peut-être pas. dev n’est plus la référence complète.',
        commandes: [
            { cmd: 'git switch main', commentaire: 'va sur main' },
            { cmd: 'git pull', commentaire: 'récupère la fusion faite par erreur' },
            { cmd: 'git switch dev', commentaire: 'revient sur dev' },
            { cmd: 'git pull', commentaire: 'met dev à jour' },
            { cmd: 'git log --oneline dev..main', commentaire: 'liste ce qui est dans main mais PAS dans dev' },
        ],
        conseil: 'Si la liste est vide : rien à faire. Sinon, sur GitHub : pull request base = dev ← compare = main, puis Merge. N’annule pas la fusion dans main (pas de revert ni de reset). Pour éviter la récidive : Settings > General > Default branch = dev.',
    },

];