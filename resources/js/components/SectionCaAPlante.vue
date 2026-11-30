<script setup lang="ts">

import { computed } from 'vue';
import type { Probleme } from '@/data/problemesGit';
import { correspond } from '@/lib/recherche';

// La liste des problèmes et la recherche sont envoyées par la page parente.
const props = withDefaults(
    defineProps<{
        problemes: Probleme[];
        recherche?: string;
    }>(),
    { recherche: '' },
);

// Les problèmes qui contiennent le texte recherché (tous si la recherche est vide)
const problemesVisibles = computed(() =>
    props.problemes.filter((p) =>
        correspond(
            [
                p.symptome,
                p.message,
                p.cause,
                p.conseil,
                ...p.commandes.map((c) => c.cmd),
                ...p.commandes.map((c) => c.commentaire),
            ],
            props.recherche,
        ),
    ),
);

// true quand une recherche est en cours (sert à ouvrir les accordéons trouvés)
const enRecherche = computed(() => props.recherche.trim() !== '');
</script>

<template>
    <section>
        <h2 class="text-2xl font-bold">💥 Ça a planté</h2>
        <p class="mt-1 mb-6 text-sm text-slate-500">
            Les erreurs les plus courantes, leur cause et comment s'en sortir.
            Clique sur un problème pour voir la solution.
        </p>

        <!-- Message si la recherche ne trouve aucun problème -->
        <p v-if="problemesVisibles.length === 0" class="text-sm text-slate-500">
            Aucune erreur ne correspond à « {{ recherche }} ».
        </p>

        <div v-else class="space-y-3">
           
            <details
                v-for="probleme in problemesVisibles"
                :key="probleme.symptome"
                :open="enRecherche"
                class="group rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
            >
                <!-- Le titre cliquable. "group-open:" applique un style quand <details> est ouvert. -->
                <summary
                    class="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium text-slate-900 dark:text-slate-100"
                >
                    <span>{{ probleme.symptome }}</span>
                    <!-- Petite flèche qui pivote à l'ouverture -->
                    <span class="text-slate-400 transition group-open:rotate-90">▶</span>
                </summary>

                <div class="space-y-3 border-t border-slate-200 p-4 text-sm dark:border-slate-700">
                    <code
                        v-if="probleme.message"
                        class="block rounded bg-red-50 px-3 py-2 font-mono text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300"
                    >
                        {{ probleme.message }}
                    </code>

                    <p class="text-slate-700 dark:text-slate-300">
                        <strong>Cause :</strong> {{ probleme.cause }}
                    </p>

                    <!-- Bloc "terminal" : même présentation que dans le stepper -->
                    <div
                        v-if="probleme.commandes.length > 0"
                        class="overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-sm"
                    >
                        <div class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
                            <template v-for="ligne in probleme.commandes" :key="ligne.cmd">
                                <code class="whitespace-nowrap text-emerald-400">{{ ligne.cmd }}</code>
                                <span class="whitespace-nowrap text-slate-400"># {{ ligne.commentaire }}</span>
                            </template>
                        </div>
                    </div>

                    <!-- Conseil ou mise en garde (seulement s'il existe) -->
                    <p
                        v-if="probleme.conseil"
                        class="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200"
                    >
                        💡 {{ probleme.conseil }}
                    </p>
                </div>
            </details>
        </div>
    </section>
</template>