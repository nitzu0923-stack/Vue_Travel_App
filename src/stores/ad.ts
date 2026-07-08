import { defineStore } from 'pinia';

const useAdStore = defineStore('ad', {
  state: () => ({
    ads: [] as {
      img: string;
      alt: string;
      link: string;
    }[],
  }),
  actions: {
    init () {
      // 假設API取得到圖片
      this.ads = [
        {
          img: new URL('@/assets/ads/ad-1.png', import.meta.url).href,
          alt: 'google',
          link: 'https://www.google.com/?hl=zh_TW',
        },
        {
          img: new URL('@/assets/ads/ad-2.png', import.meta.url).href,
          alt: 'google',
          link: 'https://www.google.com/?hl=zh_TW',
        },
        {
          img: new URL('@/assets/ads/ad-3.png', import.meta.url).href,
          alt: 'google',
          link: 'https://www.google.com/?hl=zh_TW',
        },
        {
          img: new URL('@/assets/ads/ad-4.png', import.meta.url).href,
          alt: 'google',
          link: 'https://www.google.com/?hl=zh_TW',
        },
        {
          img: new URL('@/assets/ads/ad-5.png', import.meta.url).href,
          alt: 'google',
          link: 'https://www.google.com/?hl=zh_TW',
        },
        {
          img: new URL('@/assets/ads/ad-6.png', import.meta.url).href,
          alt: 'google',
          link: 'https://www.google.com/?hl=zh_TW',
        },
      ];
    },
  },
});

export default useAdStore;
