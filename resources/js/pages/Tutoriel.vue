<script setup lang="ts">
// =====================================================================
//  Page "Tutoriel" : affichée sur l'URL /tutoriel
//  (route déclarée dans routes/web.php).
//  La page ne fait qu'assembler : un titre + le composant GitStepper
//  à qui on donne la liste des étapes.
// =====================================================================

// Head : change le titre de l'onglet du navigateur
import { Head } from '@inertiajs/vue3';
// Le composant stepper (l'affichage)
import GitStepper from '@/components/GitStepper.vue';
// Les données (le contenu des étapes)
import { etapesGit } from '@/data/etapesGit';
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
    </main>
</template>