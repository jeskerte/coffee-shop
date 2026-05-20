<script setup lang="ts">
defineProps<{
  label: string
  value: number
  hint: string
  tone?: 'neutral' | 'danger' | 'accent' | 'calm'
}>()
</script>

<template>
  <article
    class="summary-card panel"
    :class="tone ? `summary-card-${tone}` : ''"
  >
    <div class="summary-card__head">
      <p class="eyebrow">
        {{ label }}
      </p>
      <span class="summary-card__dot" />
    </div>
    <strong>{{ value }}</strong>
    <span>{{ hint }}</span>
  </article>
</template>
