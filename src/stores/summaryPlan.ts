import { defineStore } from 'pinia';

export interface Plan {
  planId: string;
  userId: string;
  image: string;
  title: string;
  userName: string;
  userAvatar: string;
  likeCount: number;
  startDate: string;
  endDate: string;
  costPerPerson: number;
  tags?: string[];
  isFavorite: boolean;
  location: { value: string; label: string }[];
}

const usePlanStore = defineStore('summaryPlan', {
  state: () => ({
    plans: [] as Plan[],
  }),
  actions: {

    // 模擬 API TODO
    async fetchPlansByLocation (location: 'all' | (string & {})) {
      if (location === 'all') {
        this.init();

        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 10));

      const locationMap: Record<string, string> = {
        taipei: '台北',
        tokyo: '東京',
        seoul: '首爾',
        osaka: '大阪',
        japan: '日本',
        korea: '韓國',
      };

      const data = Array.from({ length: 5 }, (_, i) => {
        const baseLocation = { value: location, label: locationMap[location] || location };
        const extraLocations = Object.entries(locationMap)
          .filter(([value]) => value !== location)
          .map(([value, label]) => ({ value, label }));

        return {
          planId: `${Date.now() + i}`,
          userId: `${Date.now() + i}`,
          image: `https://picsum.photos/seed/${Date.now() + i}/400/300`,
          title: `旅遊行程 ${i + 1}: 探索${['山脈', '海灘', '城市', '森林'][i % 4]}`,
          userName: `User ${i + 1}`,
          userAvatar: `https://i.pravatar.cc/150?u=${i + 1}`,
          likeCount: Math.floor(Math.random() * 500),
          startDate: `2024/0${(i % 9) + 1}/01`,
          endDate: `2024/0${(i % 9) + 1}/10`,
          costPerPerson: 500 + i * 150,
          tags: i % 2 === 0 ? ['探險', '自然', '文化體驗'] : ['自架遊', '美食'],
          isFavorite: Math.random() > 0.5,
          location: [baseLocation, extraLocations[i % extraLocations.length]!],
        };
      });

      this.plans = data;
    },

    async init () {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const data = Array.from({ length: 5 }, (_, i) => ({
        planId: `${i + 1}`,
        userId: `${i + 1}`,
        image: `https://picsum.photos/seed/${i + 1}/400/300`,
        title: `旅遊行程 ${i + 1}: 探索${['山脈', '海灘', '城市', '森林'][i % 4]}`,
        userName: `User ${i + 1}`,
        userAvatar: `https://i.pravatar.cc/150?u=${i + 1}`,
        likeCount: Math.floor(Math.random() * 500),
        startDate: `2024/0${(i % 9) + 1}/01`,
        endDate: `2024/0${(i % 9) + 1}/10`,
        costPerPerson: 500 + i * 150,
        tags: i % 2 === 0 ? ['探險', '自然', '文化體驗', '放鬆', '購物', '高價格'] : ['自架遊', '美食'],
        isFavorite: Math.random() > 0.5,
        location: [
          [{ value: 'taipei', label: '台北' }],
          [{ value: 'tokyo', label: '東京' }, { value: 'japan', label: '日本' }],
          [{ value: 'seoul', label: '首爾' }, { value: 'korea', label: '韓國' }],
        ][i % 3]!,
      }));

      this.plans = data;
    },
  },
});

export default usePlanStore;
