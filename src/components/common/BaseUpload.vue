<script setup lang="ts">
import { onMounted, ref } from 'vue';
import showMessageBox from '@/composable/showMessageBox';

const { previewImgs, limit = 10, disabled = false } = defineProps<{
  previewImgs?: string[];
  limit?: number;
  disabled?: boolean;
}>();
const previewImages = ref<string[]>([]);

const modelValue = defineModel<File[]>({ required: true });

async function handleFileUpload (event: Event) {
  const target = event.target as HTMLInputElement;
  const files = Array.from(target.files || []);

  if (files.length === 0) {
    return;
  }

  const largeFiles = files.filter((file) => file.size > 2 * 1024 * 1024);

  if (largeFiles.length > 0) {
    await showMessageBox({
      title: '檔案過大',
      content: '每個檔案不可超過2MB',
      cancelButtonVisible: false,
    });

    return;
  }

  if (files.length + modelValue.value.length > limit) {
    console.log('showMessageBox');
    await showMessageBox({
      title: '檔案超出限制',
      content: `檔案最多不可超過${limit}個`,
      cancelButtonVisible: false,
    });

    return;
  }

  previewImages.value = [...previewImages.value, ...files.map((file) => URL.createObjectURL(file))];
  modelValue.value = [...files, ...modelValue.value];
}

function init () {
  previewImages.value = previewImgs ?? [];
}

onMounted(init);

</script>

<template>
  <div
    class="
      flex flex-row flex-wrap gap-[8px]
    "
  >
    <input
      type="file"
      accept="image/*"
      id="file-upload"
      :disabled="disabled"
      multiple
      class="hidden"
      :class="{ 'cursor-not-allowed': disabled }"
      @change="handleFileUpload"
    />

    <div
      v-for="previewImg in previewImages"
      :key="previewImg"
      class="
        bg-black/80 rounded-[16px]
      "
    >
      <img
        :src="previewImg"
        alt=""
        class="w-[200px] h-[200px] object-contain"
      />
    </div>

    <label
      for="file-upload"
      class="
        flex items-center justify-center
        w-[200px] h-[200px]
        border-2 border-dashed border-gray-300
        rounded-[16px]
        text-gray-400 text-[60px]
        cursor-pointer
        hover:border-blue-500 hover:text-blue-500
        transition-colors duration-300
      "
    >
      +
    </label>
  </div>
</template>
