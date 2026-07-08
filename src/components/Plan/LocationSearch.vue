<script setup lang="ts">
import { ref, watch } from 'vue';
import travels from '@/helpers/travel';
import BaseSelect from '@/components/common/BaseSelect.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseButton from '@/components/common/BaseButton.vue';

const {
  viewportState,
  language = 'zh-TW',
  region = 'JP',
} = defineProps<{
  viewportState: 'map' | 'locationCardWall';
  language?: string;
  region?: string;
}>();
const emit = defineEmits<{
  toggleViewPortState: [value?: boolean];
  enter: [];
  select: [value: { placeId: string, title: string }]
}>();

const model = defineModel<string>('keyword', { required: true });
const suggestions = ref<{ placeId: string; title: string; }[]>([]); // 預測選單用的資料
const type = ref<string>('attraction');
const options = travels.map((item) => ({
  label: item.label,
  value: item.type,
}));

let debounceTimer: ReturnType<typeof setTimeout> | null = null;

async function getSuggestions () {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  const searchQuery = model.value.trim();

  if (!searchQuery) {
    suggestions.value = [];

    return;
  }

  debounceTimer = setTimeout(async () => {
    const { AutocompleteSuggestion } = await google.maps.importLibrary('places');
    const { suggestions: result } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input: searchQuery,
      language,
      region,
    });

    suggestions.value = result.map((item) => {
      const prediction = item.placePrediction;

      return {
        placeId: prediction!.placeId,
        title: prediction!.text.text,
      };
    });
  }, 300);
}

watch(model, getSuggestions);

async function handleEnter () {
  emit('enter');
}

const selectPrediction = async (prediction: { title: string; placeId: string }) => {
  emit('select', prediction);

  suggestions.value = [];
};

</script>

<template>
  <div
    class="
      relative
      flex flex-row justify-between items-center
      h-[50px]
      px-[48px]
      bg-white
      rounded-full
      z-planSearch
    "
  >
    <div
      class="
        relative
        flex flex-row items-center
        w-[90%] max-w-[500px] h-[32px]
        border border-black
        rounded-[32px]
      "
    >
      <BaseSelect
        v-model="type"
        :options="options"
        class="
          w-[60px]! md:w-[100px]! h-full
          border-none!
        "
      />
      <BaseInput
        v-model="model"
        placeholder="搜尋..."
        class="
          min-w-[250px]
          border-none!
        "
        @keyup.enter="handleEnter"
      />
      <ul
        v-if="suggestions.length > 0"
        class="
          absolute top-[40px]
          w-full bg-white
          shadow-lg
        "
      >
        <li
          v-for="item in suggestions"
          :key="item.placeId"
          class="
            p-2
            cursor-pointer
            hover:bg-gray-100 border-b
          "
          @click="selectPrediction(item)"
        >
          {{ item.title }}
        </li>
      </ul>
    </div>

    <BaseButton
      variant="primary"
      class="h-[32px]"
      @click="emit('toggleViewPortState')"
    >
      {{ viewportState === 'map' ? '切換景點' : '切換地圖' }}
    </BaseButton>
  </div>
</template>
