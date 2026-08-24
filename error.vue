<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="min-h-screen bg-[var(--color-wall)] flex items-center justify-center p-4 text-center">
    <div class="max-w-md space-y-6 p-8 rounded-2xl border border-[var(--color-border-accent)] bg-[var(--color-surface-card)] backdrop-blur-md shadow-[var(--shadow-card)]">
      <div class="space-y-2">
        <p class="text-6xl font-bold font-mono text-[var(--color-accent)]">
          {{ props.error.statusCode || 404 }}
        </p>
        <h1 class="text-2xl font-bold text-spray text-white">
          {{ props.error.statusCode === 404 ? 'Página no encontrada' : 'Ocurrió un error inesperado' }}
        </h1>
        <p class="text-sm text-[var(--color-text-secondary)]">
          {{ props.error.statusMessage || props.error.message || 'La ruta que buscas no existe o ha sido movida.' }}
        </p>
      </div>

      <div>
        <button
          type="button"
          class="tag-sticker px-6 py-2.5 text-sm font-semibold cursor-pointer hover:scale-105 active:scale-95 transition-transform"
          @click="handleError"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  </div>
</template>
