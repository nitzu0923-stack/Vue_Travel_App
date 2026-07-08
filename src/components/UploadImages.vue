<script setup lang="ts">
import BaseUpload from '@/components/common/BaseUpload.vue';

const modalValue = defineModel<File[]>({ default: () => [] });

</script>

<template>
  <div
    class="
      flex flex-col gap-[16px]
      w-full h-full
      px-[24px]
    "
  >
    <ul
      class="
        list-decimal
        space-y-[8px]
      "
    >
      <li>最多可上傳10張照片。</li>
      <li>每張照片大小不可超過2MB。</li>
      <li>支援JPG、PNG、GIF等圖片格式。</li>
      <li>請確保照片內容清晰，無模糊或過度曝光。</li>
      <li>上傳照片即表示您同意我們的使用條款。</li>
    </ul>
    <BaseUpload
      v-model="modalValue"
    />
  </div>
</template>
