<script setup lang="ts">
import { onMounted, ref } from 'vue';

const { previewImg, disabled = false } = defineProps<{
  previewImg?: string;
  disabled?: boolean;
}>();
const previewImage = ref<string>('');

const modelValue = defineModel<File | null>();

function handleFileUpload (event: Event) {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (file) {
    const url = URL.createObjectURL(file);
    previewImage.value = url;
    modelValue.value = file;
  } else {
    modelValue.value = null;
  }
}

function init () {
  if (previewImg) {
    previewImage.value = previewImg;
  }
}

onMounted(init);

</script>

<template>
  <div
    class="
      flex flex-col gap-[8px]
      w-full
    "
  >
    <input
      type="file"
      accept="image/*"
      :disabled="disabled"
      class="hidden"
      id="file-upload"
      @change="handleFileUpload"
    />
    <label
      for="file-upload"
      class="
        group
        relative
        flex flex-row items-center justify-center
        bg-black
        rounded-[16px]
        overflow-hidden
        cursor-pointer
      "
      :class="{
        'cursor-not-allowed!': disabled,
      }"
    >
      <img
        :src="previewImage"
        alt=""
        class="
          h-[200px]
          object-cover
        "
      />
      <div
        class="
          absolute right-[16px] bottom-[16px]
          px-[16px] py-[8px]
          rounded-full
          bg-black/80 text-white
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        "
      >
        編輯照片
      </div>
    </label>

  </div>
</template>
