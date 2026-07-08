<script setup lang="ts">
import { computed, markRaw, ref } from 'vue';
import BaseButton from '@/components/common/BaseButton.vue';
import BasePreviewImage from '@/components/common/BasePreviewImage.vue';
import BaseTabs from '@/components/common/BaseTabs.vue';
import BaseTabPane from '@/components/common/BaseTabPane.vue';
import BaseDetail from '@/components/common/BaseDetail.vue';
import BaseAvatar from '@/components/common/BaseAvatar.vue';
import UploadImages from '@/components/UploadImages.vue';
import LocationAllImage from '@/components/Plan/LocationAllImage.vue';
import useModal from '@/composable/useModal';
import showMessage from '@/composable/showMessage';
import useProfileStore from '@/stores/profile';

const { placeId } = defineProps<{
  placeId: string;
}>();
const { open } = useModal();
const profileStore = useProfileStore();
const activeTab = ref<'info' | 'reviews'>('info');
const mockData = {
  name: '澀谷交叉路口',
  mainImages: [
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
    'https://picsum.photos/id/237/800/600',
  ],
  googleRating: 4.5,
  googleRatingsTotal: 12345,
  addedToItineraryCount: 500,
  address: '日本東京澀谷區',
  phoneNumber: '+81-3-xxxx-xxxx',
  website: 'https://www.shibuya.tokyo/',
  openingHours: [
    '週一: 09:00 - 22:00',
    '週二: 09:00 - 22:00',
    '週三: 09:00 - 22:00',
    '週四: 09:00 - 22:00',
    '週五: 09:00 - 22:00',
    '週六: 10:00 - 23:00',
    '週日: 10:00 - 23:00',
  ],
  isLiked: false,
  reviews: [
    { userName: '小明', avatar: 'https://i.pravatar.cc/150?img=1', comment: '非常棒的體驗！' },
    { userName: '小華', avatar: 'https://i.pravatar.cc/150?img=2', comment: '人很多，但很值得一去。' },
  ],
};
const reviewText = ref<string>('');

const googleSearchUrl = computed(() => `https://www.google.com/search?q=${encodeURIComponent(mockData.name)}`);

function toggleLike () {
  mockData.isLiked = !mockData.isLiked;
}

function cancelReview () {
  reviewText.value = '';
}

function review () {
  if (!reviewText.value) {
    return;
  }

  showMessage({
    text: '留言成功',
    type: 'success',
  });

  reviewText.value = '';
}

function openImagesModal () {
  open(
    markRaw(LocationAllImage),
    undefined,
    { size: 'xl', title: '照片總攬' },
  );
}

async function openUploadModal () {
  const { data } = await open(
    markRaw(UploadImages),
    undefined,
    { size: 'xl', title: '上傳照片' },
  );

  console.log(data);
}

function copy () {
  navigator.clipboard.writeText(googleSearchUrl.value);

  showMessage({
    text: '複製成功',
    type: 'success',
  });
}

</script>

<template>
  <div
    class="
      w-full h-full
      p-[18px]
    "
  >
    <div
      class="
        relative
        w-full h-auto
        overflow-hidden
      "
    >
      <div
        class="
          flex flex-row items-center flex-nowrap gap-[16px]
          w-full
          overflow-x-auto
        "
      >
        <BasePreviewImage
          v-for="(image, index) in mockData.mainImages"
          :key="index"
          alt=""
          :src="image"
          width="300px"
          height="250px"
          class="
            object-contain
            rounded-[16px]
          "
        />
      </div>
      <div
        class="
          absolute bottom-[12px] right-[16px]
          flex flex-row items-center gap-[16px]
          whitespace-nowrap
        "
      >
        <BaseButton
          variant="primary"
          @click="openImagesModal"
        >
          📸
        </BaseButton>
        <BaseButton
          variant="primary"
          @click="openUploadModal"
        >
          上傳
        </BaseButton>
      </div>
    </div>

    <div class="mt-[16px]">
      <BaseTabs
        v-model="activeTab"
      >
        <BaseTabPane
          label="基本資訊"
          value="info"
        >
          <div
            class="
              flex flex-row justify-between items-center
              mt-[8px]
              text-[14px] text-transit
            "
          >
            <div
              class="
                flex flex-row gap-[8px]
              "
            >
              <a
                :href="googleSearchUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="
                flex items-center gap-[4px]
                hover:underline
              "
              >
                <span>⭐</span>
                <span>{{ mockData.googleRating }}</span>
                <span>({{ mockData.googleRatingsTotal }}則評論)</span>
              </a>
              <span>已加入行程 {{ mockData.addedToItineraryCount }} 次</span>
            </div>
            <div
              class="
                text-[24px]
                select-none
                cursor-pointer
              "
              @click="toggleLike"
            >
              <span
                v-if="mockData.isLiked"
              >
                ❤️
              </span>
              <span v-else>🤍</span>
            </div>
          </div>

          <div
            class="
              flex flex-row justify-between
              px-[16px]
              mt-[24px]
            "
          >
            <div
              class="space-y-[16px]"
            >
              <div
                class="
                  flex items-center gap-[12px]
                  shadow-md p-[12px] rounded-lg
                "
              >
                <span class="w-5 text-center">📍</span>
                <span>{{ mockData.address }}</span>
                <span
                  class="
                    ml-auto
                    cursor-pointer
                  "
                  @click="copy"
                >
                  🗐
                </span>
              </div>
              <div
                v-if="mockData.phoneNumber"
                class="
                  flex items-center gap-[12px]
                  shadow-md p-[12px] rounded-lg
                "
              >
                <span class="w-[20px] text-center">📞</span>
                <a
                  :href="`tel:${mockData.phoneNumber}`"
                  class="hover:underline"
                >
                  {{ mockData.phoneNumber }}
                </a>
                <span
                  class="
                    ml-auto
                    cursor-pointer
                  "
                  @click="copy"
                >
                  🗐
                </span>
              </div>
              <div
                v-if="mockData.website"
                class="
                  flex items-center gap-[12px]
                  shadow-md p-[12px] rounded-lg
                "
              >
                <span class="w-[20px] text-center">🌐</span>
                <a
                  :href="mockData.website"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hover:underline text-attraction"
                >
                  {{ mockData.website }}
                </a>
                <span
                  class="
                    ml-auto
                    cursor-pointer
                  "
                  @click="copy"
                >
                  🗐
                </span>
              </div>
              <BaseButton
                :variant="'tertiary'"
                @click="showMessage({
                  text: '此功能尚未開放',
                  type: 'error',
                })"
              >
                回報錯誤
              </BaseButton>

            </div>
            <div
              v-if="mockData.openingHours && mockData.openingHours.length"
              class="
                flex flex-row items-start gap-[12px]
                text-[18px]
              "
            >
              <span class="w-[20px] text-center">🕒</span>
              <div>
                <p class="font-bold">營業時間</p>
                <ul
                  class="
                    list-disc
                    tracking-[2.5px]
                  "
                >
                  <li
                    v-for="(hours, index) in mockData.openingHours"
                    :key="index"
                  >
                    {{ hours }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </BaseTabPane>
        <BaseTabPane
          label="評論"
          value="reviews"
        >
          <div class="mt-[32px]">
            <div
              class="
                flex flex-row
              "
            >
              <BaseAvatar
                :image="profileStore.my.avatar"
                class="w-[40px] h-[40px]"
              />
              <BaseDetail
                v-model="reviewText"
                placeholder="請輸入評論..."
              />
            </div>
            <div
              class="
                flex justify-end gap-[8px]
                mt-[8px]
              "
            >
              <BaseButton
                variant="secondary"
                @click="cancelReview"
              >
                取消
              </BaseButton>
              <BaseButton
                @click="review"
              >
                留言
              </BaseButton>
            </div>
            <div
              v-if="mockData.reviews.length"
              class="space-y-[16px]"
            >
              <div
                v-for="(review, index) in mockData.reviews"
                :key="index"
                class="flex gap-[16px]"
              >
                <BaseAvatar
                  :image="review.avatar"
                  class="w-[40px] h-[40px] rounded-full"
                />
                <div>
                  <p class="font-semibold">{{ review.userName }}</p>
                  <p class="text-transit">{{ review.comment }}</p>
                </div>
              </div>
            </div>
            <div
              v-else
              class="
                text-center text-transit
              "
            >
              還沒有評論。
            </div>
          </div>
        </BaseTabPane>
      </BaseTabs>
    </div>
  </div>
</template>
