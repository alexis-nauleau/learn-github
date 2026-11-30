<script setup lang="ts">


import { onBeforeUnmount, onMounted } from 'vue';
import { typesCommit, variantesCommit } from '@/data/etapesGit';

// defineModel : crée une variable "ouverte" reliée au v-model du parent.
// Si le parent écrit v-model="modaleOuverte", les deux restent synchronisées.
const ouverte = defineModel<boolean>({ default: false });


function fermer(): void {
    ouverte.value = false;
}

// Ferme la modale si on appuie sur la touche Échap.
function surTouche(evenement: KeyboardEvent): void {
    if (evenement.key === 'Escape') {
        fermer();
    }
}

// onMounted : s'exécute quand le composant apparaît → on écoute le clavier.
onMounted(() => window.addEventListener('keydown', surTouche));
// onBeforeUnmount : s'exécute avant qu'il disparaisse → on arrête d'écouter.
onBeforeUnmount(() => window.removeEventListener('keydown', surTouche));
</script>

<template>
    <!-- Teleport : place la modale à la fin du <body>, au-dessus de tout le reste -->
    <Teleport to="body">
        <!-- Fond sombre. @click.self = ferme seulement si on clique sur le fond, pas sur la fenêtre -->
        <div
            v-if="ouverte"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            @click.self="fermer"
        >
            <!-- La fenêtre. role="dialog" aide les lecteurs d'écran. -->
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="titre-modale-commit"
                class="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6 text-slate-900 shadow-xl"
            >
               
                <div class="mb-4 flex items-start justify-between gap-4">
                    <div>
                        <h2 id="titre-modale-commit" class="text-xl font-bold">
                            Écrire un message de commit
                        </h2>
                        <p class="mt-1 text-sm text-muted-foreground">
                            Convention « Conventional Commits » : un type, deux-points, une description courte.
                        </p>
                    </div>
                                    
                    <button
                        type="button"
                        class="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                        aria-label="Fermer"
                        title="Fermer (Échap)"
                        @click="fermer"
                    >

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            class="size-5"
                        >
                            <line x1="6" y1="6" x2="18" y2="18" />
                            <line x1="18" y1="6" x2="6" y2="18" />
                        </svg>
                    </button>
                </div>

                <!-- Tableau des types -->
                <h3 class="mb-2 font-semibold">Les types</h3>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-sm">
                        <thead class="border-b text-muted-foreground">
                            <tr>
                                <th class="py-2 pr-4">Type</th>
                                <th class="py-2 pr-4">À quoi ça sert</th>
                                <th class="py-2">Exemple</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Une ligne de tableau par type de commit -->
                            <tr v-for="t in typesCommit" :key="t.type" class="border-b last:border-0">
                                <td class="py-2 pr-4">
                                    <span class="rounded bg-amber-100 px-2 py-0.5 font-mono text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                                        {{ t.type }}
                                    </span>
                                </td>
                                <td class="py-2 pr-4">{{ t.role }}</td>
                                <td class="py-2 font-mono text-xs whitespace-nowrap">git commit -m "{{ t.exemple }}"</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Variantes d'écriture -->
                <h3 class="mt-6 mb-2 font-semibold">Les variantes d'écriture</h3>
                <ul class="space-y-3 text-sm">
                    <li v-for="v in variantesCommit" :key="v.type">
                        <span class="font-mono font-semibold">{{ v.type }}</span>
                        <span class="text-muted-foreground"> : {{ v.role }}</span>
                        <code class="mt-1 block rounded bg-slate-900 px-3 py-1.5 text-xs text-emerald-400">{{ v.exemple }}</code>
                    </li>
                </ul>

                <p class="mt-6 text-xs text-muted-foreground">
                    Astuce : si tu hésites entre deux types, demande-toi « qu'est-ce que l'utilisateur verra de différent ? ».
                    Rien → chore, style, refactor ou docs. Une nouveauté → feat. Un bug en moins → fix.
                </p>
            </div>
        </div>
    </Teleport>
</template>