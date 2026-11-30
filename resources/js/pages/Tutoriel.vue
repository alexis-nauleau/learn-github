<script setup lang="ts">



import { Head } from '@inertiajs/vue3';
import GitStepper from '@/components/GitStepper.vue';
import SectionCaAPlante from '@/components/SectionCaAPlante.vue';
import { etapesGit } from '@/data/etapesGit';
import { problemesGit } from '@/data/problemesGit';
</script>

<template>
    <Head title="Tutoriel Git / GitHub" />

    <main class="mx-auto max-w-3xl px-6 py-12">
        <header class="mb-10">
            <h1 class="text-3xl font-bold">Tutoriel Git / GitHub</h1>
            <p class="mt-2 text-muted-foreground">
                De la liaison VS Code ↔ GitHub jusqu'à la pull request dev → main.
                Clique sur une étape pour l'ouvrir.
            </p>
        </header>

        <!-- :etapes="etapesGit" envoie la liste au composant (c'est sa "prop") -->
        <GitStepper :etapes="etapesGit" />


        <hr class="my-12 border-slate-200 dark:border-slate-700" />

        <!-- La section des erreurs fréquentes -->
        <SectionCaAPlante :problemes="problemesGit" />
    </main>
</template>