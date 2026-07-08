<script setup lang="ts">
import { ref, watch } from 'vue';

defineProps<{
  type: 'input' | 'detail' | 'select' | 'number' | 'upload' | 'button';
  label: string;
  step?: number;
  min?: number;
  unit?: string;
  options?: { label: string; value: any }[];
}>();

const modelValue = defineModel();
const previewImage = ref<string | null>(null);

function handleFileUpload (event: Event) {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (file) {
    const url = URL.createObjectURL(file);
    previewImage.value = url;
  }
}

watch(modelValue, (newVal) => {
  console.log('子組件 A 內部的 model 變了：', newVal);
});

</script>

<template>
  <div
    class="
      flex flex-row gap-[8px]
      w-full min-h-[40px]
      px-[8px] py-[8px]
    "
  >
    <label
      class="
        min-w-[80px] h-full
        text-[16px]
      "
    >
      {{ label }}
    </label>

    <!-- Input Type -->
    <template v-if="type === 'input'">
      <input
        v-model="modelValue"
        type="text"
        placeholder="請輸入內容"
        class="
          w-full
          border border-black
          focus:outline-none
        "
      />
    </template>

    <!-- Detail (Textarea) Type -->
    <template v-else-if="type === 'detail'">
      <textarea
        v-model="modelValue as string"
        placeholder="請輸入內容"
        class="
          w-full h-[60px]
          border border-black
        "
      />
    </template>

    <!-- Select Type -->
    <template v-else-if="type === 'select'">
      <select
        v-model="modelValue"
        class="
          w-full
          border border-black
        "
      >
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </template>

    <!-- Upload Type -->
    <template v-else-if="type === 'upload'">
      <div
        class="
          flex flex-col gap-[8px]
          w-full
        "
      >
        <input
          type="file"
          accept="image/*"
          class="w-full"
          @change="$emit('update:modelValue', handleFileUpload($event))"
        />
        <div
          v-if="modelValue"
          class="
            w-[100px] h-[100px]
            border border-gray-300
            rounded-[4px]
            overflow-hidden
          "
        >
          <img
            :src="previewImage ?? ''"
            alt=""
            class="
              w-full h-full
              object-fit
            "
          />
        </div>
      </div>
    </template>

    <!-- Number Type -->
    <template v-else>
      <div
        class="
          flex flex-row gap-[8px]
        "
      >
        <input
          :value="modelValue"
          type="number"
          :step="step ?? 1"
          :min="min ?? 0"
          placeholder="請輸入數量"
          class="
            border border-black
          "
          @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value ? Math.max(0.5, Number(($event.target as HTMLInputElement).value)) : 0.5)"
        />
        <div>
          {{ unit }}
        </div>
      </div>
    </template>
  </div>
</template>
