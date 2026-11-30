<script setup lang="ts">


// ref : crée une variable "réactive" 
import { ref } from 'vue';

import { Check, ChevronLeft, ChevronRight, Copy, Globe } from '@lucide/vue';

import type { Etape } from '@/data/etapesGit';

import ModaleConventionsCommit from '@/components/ModaleConventionsCommit.vue';

// Les "props" sont les données que la page parente.
const props = defineProps<{
    etapes: Etape[];
}>();


const etapeActive = ref(0);

// Identifiant de la commande qui vient d'être copiée (pour afficher une coche).

const commandeCopiee = ref<string | null>(null);
const modaleOuverte = ref(false);

function ouvrir(index: number): void {
    etapeActive.value = index;
}

// Passe à l'étape suivante, sans dépasser la dernière.
function suivante(): void {
    if (etapeActive.value < props.etapes.length - 1) {
        etapeActive.value++;
    }
}

// Revient à l'étape précédente, sans descendre sous 0.
function precedente(): void {
    if (etapeActive.value > 0) {
        etapeActive.value--;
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
    
    <ol class="relative">
       
        <li
            v-for="(etape, index) in etapes"
            :key="etape.titre"
            class="relative flex gap-4 pb-6 last:pb-0"
        >
            
            <div class="flex flex-col items-center">
                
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
                    <Check v-if="index < etapeActive" class="size-4" />
                    <span v-else>{{ index + 1 }}</span>
                </button>

                <div
                    v-if="index < etapes.length - 1"
                    class="mt-1 w-0.5 flex-1 bg-slate-800 dark:bg-slate-600"
                />
            </div>

            <div class="min-w-0 flex-1 pt-1">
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

                        <div class="grid grid-cols-[auto_1fr_auto] items-center gap-x-6 gap-y-1.5">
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

                    <!-- Boutons Précédent / Suivant -->
                    <div class="flex gap-2 pt-1">
                        <button
                            type="button"
                            class="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-accent disabled:opacity-40"
                            :disabled="index === 0"
                            @click="precedente"
                        >
                            <ChevronLeft class="size-4" /> Précédent
                        </button>
                        <button
                            type="button"
                            class="inline-flex items-center gap-1 rounded-md bg-amber-600 px-3 py-1.5 text-sm text-white hover:bg-amber-700 disabled:opacity-40"
                            :disabled="index === etapes.length - 1"
                            @click="suivante"
                        >
                            Suivant <ChevronRight class="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </li>
    </ol>

    <ModaleConventionsCommit v-model="modaleOuverte" />
</template>