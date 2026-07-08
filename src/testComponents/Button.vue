<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue';
</script>

<template>
  <div class="p-4 space-y-4">
    <BaseButton>
      按鈕
    </BaseButton>

    <BaseButton :disabled="true">
      特長按鈕123456789
    </BaseButton>

    <BaseButton :variant="'secondary'">
      按鈕
    </BaseButton>

    <BaseButton :variant="'secondary'" :disabled="true">
      按鈕
    </BaseButton>

    <BaseButton :variant="'tertiary'">
      按鈕
    </BaseButton>

    <BaseButton :variant="'tertiary'" :disabled="true">
      按鈕
    </BaseButton>
  </div>
</template>
