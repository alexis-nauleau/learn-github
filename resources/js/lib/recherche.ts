
export function normaliser(texte: string): string {
    return texte
        .toLowerCase()
        .normalize('NFD') // sépare chaque lettre de son accent ("é" → "e" + "´")
        .replace(/[\u0300-\u036f]/g, ''); // supprime les accents ainsi séparés
}

// Renvoie true si AU MOINS UN des textes contient la recherche.
// Une recherche vide correspond à tout (rien n'est filtré).
export function correspond(textes: (string | undefined)[], recherche: string): boolean {
    const cherche = normaliser(recherche.trim());

    if (cherche === '') {
        return true;
    }

    // .some() : vrai dès qu'un élément de la liste remplit la condition
    return textes.some((texte) => texte !== undefined && normaliser(texte).includes(cherche));
}