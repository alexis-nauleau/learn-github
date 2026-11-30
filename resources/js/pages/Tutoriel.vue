<script setup lang="ts">

import { ref } from 'vue';
import { Head } from '@inertiajs/vue3';
import GitStepper from '@/components/GitStepper.vue';
import SectionCaAPlante from '@/components/SectionCaAPlante.vue';
import { etapesGit } from '@/data/etapesGit';
import { problemesGit } from '@/data/problemesGit';


const recherche = ref('');
</script>

<template>
    <Head title="Tutoriel Git / GitHub" />

    <main class="mx-auto max-w-3xl px-6 py-12">
        <header class="mb-8">
            <h1 class="text-3xl font-bold">Tutoriel Git / GitHub</h1>
            <p class="mt-2 text-muted-foreground">
                De la liaison VS Code ↔ GitHub jusqu'à la pull request dev → main.
                Clique sur une étape pour l'ouvrir.
            </p>
        </header>

        <!-- ===== Barre de recherche ===== -->
        <!-- "sticky top-0" : la barre reste collée en haut de l'écran quand on descend -->
        <div class="sticky top-0 z-20 mb-8 bg-white/90 py-3 backdrop-blur dark:bg-slate-950/90">
            <div class="relative">
                <!-- v-model : relie le champ à la variable "recherche" dans les deux sens -->
                <input
                    v-model="recherche"
                    type="search"
                    placeholder="Rechercher une commande, une erreur… (ex : push, supprimer, conflit)"
                    aria-label="Rechercher dans le tutoriel"
                    class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 pr-10 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <!-- Bouton pour vider la recherche (visible seulement si on a tapé quelque chose) -->
                <button
                    v-if="recherche"
                    type="button"
                    class="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Effacer la recherche"
                    @click="recherche = ''"
                >
                    ✕
                </button>
            </div>
        </div>

        <!-- :recherche="recherche" envoie le texte tapé aux deux composants,
             qui filtrent chacun leur propre contenu -->
        <GitStepper :etapes="etapesGit" :recherche="recherche" />

        <hr class="my-12 border-slate-200 dark:border-slate-700" />

        <SectionCaAPlante :problemes="problemesGit" :recherche="recherche" />
    </main>
</template>