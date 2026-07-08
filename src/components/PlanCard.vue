<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import BaseAvatar from '@/components/common/BaseAvatar.vue';

const router = useRouter();
const {
  planId,
  userId,
  userAvatar,
  userName,
  startDate,
  endDate,
  costPerPerson,
  image,
  location,
  likeCount,
  tags,
  title,
  mode = 'detail',
} = defineProps<{
  planId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  image: string;
  title: string;
  startDate: string;
  endDate: string;
  likeCount: number;
  costPerPerson: number;
  tags?: string[];
  location: { label: string; value: string; }[];
  mode?: 'detail' | 'summary';
}>();
const emit = defineEmits<{
  goDetail: [planId: string];
}>();

const isFavorite = defineModel<boolean>('isFavorite', { default: false });

const days = computed(() => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());

  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
});

const locationDisplay = computed(() => location.map(({ label }) => label).join('、'));

const goProfile = () => {
  router.push(`/profile/${userId}`);
};

const goDetail = () => {
  emit('goDetail', planId);
};
</script>

<template>
  <div
    class="
      flex flex-col
      w-[300px]
      text-[14px] text-transit
      bg-primary
      rounded-[16px]
      cursor-pointer
      shadow-xl
      overflow-hidden
      transition-shadow
      select-none
    "
    :class="mode === 'detail' ? 'h-[400px]' : 'h-[230px]'"
    @click="goDetail"
  >
    <div
      class="
        relative
        w-full
      "
      :class="mode === 'detail' ? 'h-[130px]' : 'h-[110px]'"
    >
      <img
        :src="image"
        class="
          w-full h-full
          object-cover object-center
        "
        alt=""
      />

      <div
        v-if="mode === 'detail'"
        class="
          absolute top-[10px] right-[10px]
          text-[24px]
          cursor-pointer
          drop-shadow-md
        "
        @click.stop="isFavorite = !isFavorite"
      >
        {{ isFavorite ? '❤️' : '🤍' }}
      </div>
    </div>

    <div
      class="
        flex flex-col gap-[8px]
        p-[16px]
        text-[14px]
      "
    >
      <div
        class="
          w-full
          text-[20px] text-attraction font-bold
          truncate
        "
      >
        {{ title }}
      </div>

      <div
        v-if="mode === 'detail'"
        class="flex items-center justify-between"
      >
        <div
          class="
            flex items-center gap-[8px]
            cursor-pointer
            hover:opacity-80 transition-opacity
          "
          @click.stop="goProfile"
        >
          <div
            class="
              w-[30px] h-[30px]
              bg-transit
              rounded-full
              overflow-hidden
            "
          >
            <BaseAvatar
              :image="userAvatar"
              class="
                w-full h-full
              "
            />
          </div>
          <div
            class="
              truncate
              max-w-[80px]
            "
          >
            {{ userName }}
          </div>
        </div>
        <span>
          ❤️ ({{ likeCount }})
        </span>

      </div>

      <div>
        {{ startDate }} - {{ endDate }} · {{ days }}天
      </div>

      <div
        class="
          flex items-center gap-[4px]
        ">
        📍 {{ locationDisplay }}
      </div>

      <div
        v-if="mode === 'detail'"
        class="text-[20px] text-attraction font-semibold"
      >
        ${{ costPerPerson.toLocaleString() }} / 人
      </div>

      <div
        v-if="mode === 'detail'"
        class="
          flex gap-[8px]
          pb-[8px]
          overflow-x-auto
        "
      >
        <div
          v-for="tag in tags"
          :key="tag"
          class="
            text-transit
            bg-transit/30
            px-[8px] py-[4px]
            rounded-full
            whitespace-nowrap
          "
          @click.stop
        >
          #{{ tag }}
        </div>
      </div>
    </div>
  </div>
</template>
