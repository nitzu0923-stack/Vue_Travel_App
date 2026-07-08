import { ref } from 'vue';

export const wishingWellVisible = ref(false);

export function toggleWishingWellVisible (force?: boolean) {
  wishingWellVisible.value = force ?? !wishingWellVisible.value;
}
