import { defineStore } from 'pinia';

export interface Attraction {
  placeId: string;
  title: string;
  image: string;
  stars: number;
  location: string;
  isLiked: boolean;
}

const useAttractionStore = defineStore('attraction', {
  state: () => ({
    list: [] as Attraction[],
    totalPage: 1,
    currentPage: 1,
  }),

  actions: {
    async fetchAttractions (type: 'search' | 'loadMore', params?: {
      keyword?: string;
    }) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const nextPage = type === 'search' ? 1 : this.currentPage + 1;

      const locationsPool = ['台北', '東京', '首爾', '大阪', '京都', '紐約', '倫敦', '巴黎'];
      const titlesPool = ['故宮博物院', '東京鐵塔', '景福宮', '大阪城', '清水寺', '自由女神像', '大笨鐘', '艾菲爾鐵塔'];
      const totalPage = 10;

      const mockData: Attraction[] = Array.from({ length: 30 }, (_, i) => {
        const randomLocation = locationsPool[Math.floor(Math.random() * locationsPool.length)];
        const randomTitle = titlesPool[Math.floor(Math.random() * titlesPool.length)];
        const randomHeight = Math.floor(Math.random() * (600 - 200 + 1)) + 200;

        return {
          placeId: `${i + 1}`,
          title: `景點 ${randomTitle} ${i + 1}`, // 確保標題唯一性
          image: `https://picsum.photos/seed/attraction-${i + 1}/400/${randomHeight}`,
          stars: parseFloat((Math.random() * 2 + 3).toFixed(1)),
          location: randomLocation!,
          isLiked: Math.random() < 0.5,
        };
      });

      if (type === 'search') {
        this.list = [...mockData];
      } else {
        this.list = [...this.list, ...mockData];
      }

      this.totalPage = totalPage;
      this.currentPage = nextPage;
    },

    resetCurrentPage () {
      this.currentPage = 1;
    },
  },
});

export default useAttractionStore;
