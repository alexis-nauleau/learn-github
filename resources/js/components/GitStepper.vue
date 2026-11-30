<script setup lang="ts">

// ref : crée une variable "réactive" (quand elle change, l'affichage se met à jour)
// computed : une valeur recalculée automatiquement quand ce dont elle dépend change
// watch : exécute du code quand une valeur change

import { computed, ref, watch } from 'vue';
import { Check, ChevronLeft, ChevronRight, Copy, Globe } from '@lucide/vue';
import type { Etape } from '@/data/etapesGit';
import ModaleConventionsCommit from '@/components/ModaleConventionsCommit.vue';
import { correspond } from '@/lib/recherche';

// Les "props" sont les données que la page parente envoie au composant.
// withDefaults : valeur par défaut si la page n'envoie pas de recherche.
const props = withDefaults(
    defineProps<{
        etapes: Etape[];
        recherche?: string; 
    }>(),
    { recherche: '' },
);


const etapeActive = ref(0);

// Identifiant de la commande qui vient d'être copiée (pour afficher une coche).

const commandeCopiee = ref<string | null>(null);


const modaleOuverte = ref(false);

// Les étapes à afficher, filtrées par la recherche.
// On garde "index" (la position d'origine) pour que l'étape 9 reste "Étape 9"
// même si les étapes 1 à 8 sont masquées.
const etapesVisibles = computed(() =>
    props.etapes
        .map((etape, index) => ({ etape, index }))
        .filter(({ etape }) =>
            correspond(
                [
                    etape.titre,
                    etape.phase,
                    etape.description,
                    // ...: "étale" les tableaux dans la liste des textes à tester
                    ...etape.commandes.map((c) => c.cmd),
                    ...etape.commandes.map((c) => c.commentaire),
                    ...(etape.navigateur ?? []),
                ],
                props.recherche,
            ),
        ),
);

// Quand la recherche change, on ouvre automatiquement le 1er résultat.
watch(
    () => props.recherche,
    () => {
        const premier = etapesVisibles.value[0];

        if (premier) {
            etapeActive.value = premier.index;
        }
    },
);

// Position de l'étape ouverte DANS la liste visible (-1 si elle est masquée).
const positionActive = computed(() =>
    etapesVisibles.value.findIndex((v) => v.index === etapeActive.value),
);

// Ouvre l'étape n° index.
function ouvrir(index: number): void {
    etapeActive.value = index;
}

// Passe à l'étape visible suivante, sans dépasser la dernière.
function suivante(): void {
    const prochaine = etapesVisibles.value[positionActive.value + 1];

    if (prochaine) {
        etapeActive.value = prochaine.index;
    }
}

// Revient à l'étape visible précédente, sans descendre sous la première.
function precedente(): void {
    const precedenteVisible = etapesVisibles.value[positionActive.value - 1];

    if (precedenteVisible) {
        etapeActive.value = precedenteVisible.index;
    }
}

// Copie une commande dans le presse-papiers.
// "cle" identifie la commande (étape + ligne) pour afficher la coche au bon endroit.
async function copier(cmd: string, cle: string): Promise<void> {
    try {
        await navigator.clipboard.writeText(cmd);
        commandeCopiee.value = cle;
        // Efface la coche après 1,5 seconde
        setTimeout(() => (commandeCopiee.value = null), 1500);
    } catch {
        // Le navigateur peut refuser (page non sécurisée) : on ne fait rien.
    }
}
</script>

<template>
    <!-- Message si la recherche ne trouve aucune étape -->
    <p v-if="etapesVisibles.length === 0" class="text-sm text-slate-500">
        Aucune étape ne correspond à « {{ recherche }} ».
    </p>

    <!-- <ol> = liste numérotée : chaque <li> est une étape -->
    <ol v-else class="relative">
        <!-- v-for : répète ce bloc pour chaque étape VISIBLE.
             "index" = position d'origine, "position" = place dans la liste filtrée. -->
        <li
            v-for="({ etape, index }, position) in etapesVisibles"
            :key="etape.titre"
            class="relative flex gap-4 pb-6 last:pb-0"
        >
            <!-- ===== Colonne de gauche : le rond + la ligne verticale ===== -->
            <div class="flex flex-col items-center">
                <!-- Le rond numéroté. :class ajoute des classes selon l'état. -->
                <button
                    type="button"
                    class="z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-4 text-sm font-bold text-white transition"
                    :class="
                        index === etapeActive
                            ? 'border-amber-500 bg-slate-900 ring-4 ring-amber-500/30'
                            : index < etapeActive
                              ? 'border-amber-700 bg-amber-700'
                              : 'border-amber-700 bg-slate-900 hover:border-amber-500'
                    "
                    :aria-label="`Ouvrir l'étape ${index + 1} : ${etape.titre}`"
                    @click="ouvrir(index)"
                >
                    <!-- v-if / v-else : coche si l'étape est passée, sinon le numéro -->
                    <Check v-if="index < etapeActive" class="size-4" />
                    <span v-else>{{ index + 1 }}</span>
                </button>

                <!-- La ligne verticale (pas affichée après la dernière étape visible) -->
                <div
                    v-if="position < etapesVisibles.length - 1"
                    class="mt-1 w-0.5 flex-1 bg-slate-800 dark:bg-slate-600"
                />
            </div>

            <!-- ===== Colonne de droite : le contenu de l'étape ===== -->
            <div class="min-w-0 flex-1 pt-1">
                <!-- Titre cliquable + étiquette de phase -->
                <button
                    type="button"
                    class="flex flex-wrap items-center gap-2 text-left"
                    @click="ouvrir(index)"
                >
                    <span
                        class="font-semibold"
                        :class="index === etapeActive ? 'text-foreground' : 'text-muted-foreground'"
                    >
                        Étape {{ index + 1 }} : {{ etape.titre }}
                    </span>
                    <span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                        {{ etape.phase }}
                    </span>
                </button>

                <!-- Le détail n'est affiché QUE pour l'étape ouverte -->
                <div v-if="index === etapeActive" class="mt-3 space-y-3">
                    <p class="text-sm text-muted-foreground">{{ etape.description }}</p>

                    <!-- Bloc "terminal" : une ligne par commande, format  commande   # commentaire -->
                    <div
                        v-if="etape.commandes.length > 0"
                        class="overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-sm"
                    >
                        <!-- Grille à 3 colonnes : commande | commentaire | bouton copier.
                             "auto" = largeur de la plus longue commande → les # sont alignés -->
                        <div class="grid grid-cols-[auto_1fr_auto] items-center gap-x-6 gap-y-1.5">
                            <!-- <template v-for> répète 3 cellules par commande sans ajouter de balise -->
                            <template v-for="(ligne, i) in etape.commandes" :key="ligne.cmd">
                                <code class="whitespace-nowrap text-emerald-400">{{ ligne.cmd }}</code>
                                <span class="whitespace-nowrap text-slate-400"># {{ ligne.commentaire }}</span>
                                <button
                                    type="button"
                                    class="flex items-center gap-1 text-xs text-slate-500 hover:text-white"
                                    :title="`Copier : ${ligne.cmd}`"
                                    @click="copier(ligne.cmd, `${index}-${i}`)"
                                >
                                    <Check v-if="commandeCopiee === `${index}-${i}`" class="size-3.5 text-emerald-400" />
                                    <Copy v-else class="size-3.5" />
                                </button>
                            </template>
                        </div>
                    </div>

                    <!-- Actions à faire dans le navigateur (seulement si l'étape en a) -->
                    <div
                        v-if="etape.navigateur"
                        class="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm dark:border-amber-900 dark:bg-amber-950/30"
                    >
                        <p class="mb-2 flex items-center gap-2 font-medium text-amber-800 dark:text-amber-300">
                            <Globe class="size-4" /> Sur github.com
                        </p>
                        <ol class="list-decimal space-y-1 pl-5 text-foreground">
                            <li v-for="action in etape.navigateur" :key="action">{{ action }}</li>
                        </ol>
                    </div>

                    <!-- Bouton qui ouvre la modale (seulement si l'étape a conventionsCommit: true) -->
                    <button
                        v-if="etape.conventionsCommit"
                        type="button"
                        class="rounded-md border border-amber-600 px-3 py-1.5 text-sm text-amber-700 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/30"
                        @click="modaleOuverte = true"
                    >
                        📝 Toutes les façons d'écrire un commit
                    </button>

                    <!-- Boutons Précédent / Suivant (naviguent parmi les étapes visibles) -->
                    <div class="flex gap-2 pt-1">
                        <button
                            type="button"
                            class="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-accent disabled:opacity-40"
                            :disabled="position === 0"
                            @click="precedente"
                        >
                            <ChevronLeft class="size-4" /> Précédent
                        </button>
                        <button
                            type="button"
                            class="inline-flex items-center gap-1 rounded-md bg-amber-600 px-3 py-1.5 text-sm text-white hover:bg-amber-700 disabled:opacity-40"
                            :disabled="position === etapesVisibles.length - 1"
                            @click="suivante"
                        >
                            Suivant <ChevronRight class="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </li>
    </ol>

    <!-- La modale : v-model relie son état d'ouverture à la variable modaleOuverte -->
    <ModaleConventionsCommit v-model="modaleOuverte" />
</template>