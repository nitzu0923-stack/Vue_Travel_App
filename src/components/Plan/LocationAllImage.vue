<script setup lang="ts">
import {
  ref, onMounted, computed,
} from 'vue';
import { useRouter } from 'vue-router';
import BaseButton from '../common/BaseButton.vue';
import BaseAvatar from '../common/BaseAvatar.vue';

const emit = defineEmits<{
  close: [];
}>();

const images = ref<{
  id: string;
  src: string;
  likes: number;
  isLiked: boolean;
  userId: string;
  userImage: string,
}[]>([]);
const selectedImage = ref<{
  id: string;
  src: string;
  likes: number;
  isLiked: boolean;
  userId: string;
  userImage: string,
} | null>(null);
const imageIndex = ref<number>(0);
const router = useRouter();
const nextDisabled = computed(() => imageIndex.value === images.value.length - 1);
const prevDisabled = computed(() => imageIndex.value === 0);
const isLoading = ref(true);

const selectImage = (index: number) => {
  selectedImage.value = images.value[index]!;
  imageIndex.value = index;
};

const changeImage = (type: 'next' | 'prev') => {
  imageIndex.value = type === 'next' ? imageIndex.value + 1 : imageIndex.value - 1;
  selectedImage.value = images.value[imageIndex.value]!;
};

function toggleLikeImage () {
  selectedImage.value!.isLiked = !selectedImage.value!.isLiked;
  selectedImage.value!.likes = (selectedImage.value!.isLiked
    ? selectedImage.value!.likes + 1
    : selectedImage.value!.likes - 1
  );
}

onMounted(() => {
  setTimeout(() => {
    images.value = [
      {
        id: '123',
        src: 'https://picsum.photos/id/237/800/900',
        likes: 123,
        isLiked: false,
        userId: 'string',
        userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      },
      {
        id: '456',
        src: 'https://picsum.photos/id/237/800/900',
        likes: 456,
        isLiked: false,
        userId: 'string',
        userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      },
      {
        id: '789',
        src: 'https://picsum.photos/id/237/800/900',
        likes: 789,
        isLiked: false,
        userId: 'string',
        userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      },
    ];
    if (images.value.length > 0) {
      selectedImage.value! = images.value[0]!;
    }
    isLoading.value = false;
  }, 500);
});

function goToProfile () {
  router.push(`/profile/${selectedImage.value!.userId}`);

  emit('close');
}

</script>

<template>
  <div
    v-if="!isLoading"
    class="
      flex flex-row
      h-full
      p-[16px]
    ">
    <div
      class="
        w-1/4
        pr-[16px]
        overflow-y-auto
      "
    >
      <div class="grid grid-cols-2 gap-[16px]">
        <div
          v-for="(image, index) in images"
          :key="image.id"
          class="cursor-pointer"
          @click="selectImage(index)"
        >
          <img
            :src="image.src"
            alt=""
            class="
              w-full h-[100px]
              object-cover
              border-2
            "
            :class="{ 'border-blue-500': imageIndex === index }"
          />
        </div>
      </div>
    </div>

    <div
      class="
        relative flex items-center justify-center
        w-3/4 h-[550px]
        bg-black
      ">
      <img
        :src="selectedImage!.src"
        alt=""
        class="
          h-full object-contain
        "
      />
      <BaseButton
        class="
          absolute left-4
          text-4xl
        "
        :disabled="prevDisabled"
        @click="changeImage('prev')"
      >
        &lt;
      </BaseButton>
      <BaseButton
        class="
          absolute right-4
          text-4xl
        "
        :disabled="nextDisabled"
        @click="changeImage('next')"
      >
        &gt;
      </BaseButton>

      <div
        class="
          absolute bottom-[16px] left-[16px]
          flex items-center gap-[8px]
          text-white
          select-none
        "
      >
        <BaseAvatar
          :image="selectedImage!.userImage"
          class="
            w-[40px] h-[40px]
            cursor-pointer
          "
          @click="goToProfile"
        />
        <span
          class="cursor-pointer"
          @click="toggleLikeImage"
        >
          {{ selectedImage!.isLiked ? '❤️' : '🤍' }}
        </span>
        <span>{{ selectedImage!.likes }}</span>
      </div>
    </div>
  </div>
</template>
