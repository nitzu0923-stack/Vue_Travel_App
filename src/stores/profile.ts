import { defineStore } from 'pinia';

type Profile = {
  userId: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  photos: string[];
  plans: {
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
    location: { label: string; value: string; }[];
  }[];
  favoritePlans: {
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
    isFavorite: true;
    location: { label: string; value: string; }[];
  }[];
  favoriteAttractions: {
    id: number;
    image: string;
    name: string;
    amount: number;
    location: string;
  }[];
  favoriteFoods: {
    id: number;
    image: string;
    name: string;
    amount: number;
    location: string;
  }[];
};

const useProfileStore = defineStore('profile', {
  state: () => ({
    my: {
      userId: '',
      name: '',
      email: '',
      // TODO 之後會改
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      bio: '',
      followers: 0,
      following: 0,
      photos: [],
      plans: [],
      favoritePlans: [],
      favoriteAttractions: [],
      favoriteFoods: [],
    } as Profile,
    current: {
      userId: '',
      name: '',
      email: '',
      avatar: '',
      bio: '',
      followers: 0,
      following: 0,
      photos: [],
      plans: [],
      favoritePlans: [],
      favoriteAttractions: [],
      favoriteFoods: [],
    } as Profile,
  }),
  getters: {
    upcomingAndUnderwayPlans: (state) => {
      const now = new Date();

      return state.my.plans.filter((plan) => {
        const startDate = new Date(plan.startDate.replace(/\//g, '-'));
        const endDate = new Date(plan.endDate.replace(/\//g, '-'));

        return startDate > now || (startDate <= now && endDate >= now);
      })
        .sort((a, b) => {
          const dateA = new Date(a.startDate.replace(/\//g, '-'));
          const dateB = new Date(b.startDate.replace(/\//g, '-'));

          return dateA.getTime() - dateB.getTime();
        });
    },
    pastPlans: (state) => {
      const now = new Date();

      return state.my.plans.filter((plan) => {
        const endDate = new Date(plan.endDate.replace(/\//g, '-'));

        return endDate < now;
      })
        .sort((a, b) => {
          const dateA = new Date(a.startDate.replace(/\//g, '-'));
          const dateB = new Date(b.startDate.replace(/\//g, '-'));

          return dateA.getTime() - dateB.getTime();
        });
    },
  },
  actions: {
    async getProfile (userId?: string) {
      // 模擬 API 請求
      await new Promise((resolve) => setTimeout(resolve, 500));

      const mockData = {
        userId: userId || 'user-c',
        name: userId ? `User ${userId}` : '我的名字',
        email: userId ? `user${userId}@example.com` : 'me@example.com',
        avatar: `https://i.pravatar.cc/150?u=${userId || 'my-id-123'}`,
        bio: '這是我的個人簡介，熱愛旅遊與分享。',
        followers: Math.floor(Math.random() * 1000),
        following: Math.floor(Math.random() * 500),
      };

      if (userId) {
        this.current = { ...this.current, ...mockData };
      } else {
        this.my = { ...this.my, ...mockData };
      }
    },

    async getPhotos (userId?: string) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const photos = Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/profile-${userId || 'my'}-${i}/400/400`);
      if (userId) {
        this.current.photos = photos;
      } else {
        this.my.photos = photos;
      }
    },

    async getPlans (userId?: string) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const plans = Array.from({ length: 3 }, (_, i) => ({
        planId: `${Date.now() + i}`,
        userId: `${Date.now() + i}`,
        image: `https://picsum.photos/seed/plan-${i}/400/300`,
        title: `我的行程 ${i + 1}`,
        userName: userId ? `User ${userId}` : '我的名字',
        userAvatar: `https://i.pravatar.cc/150?u=${userId || 'my'}`,
        likeCount: 10,
        startDate: '2024/05/01',
        endDate: '2024/05/05',
        costPerPerson: 1000,
        tags: i % 2 === 0 ? ['探險', '自然'] : ['美食', '放鬆'],
        isFavorite: Math.random() > 0.5,
        location: [{ label: '台北', value: 'taipei' }],
      }));

      if (userId) {
        this.current.plans = plans;
      } else {
        this.my.plans = plans;
      }
    },

    async getFavorites (userId?: string) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const favoriteAttractions = [
        {
          id: 1, image: 'https://picsum.photos/seed/att-1/400/300', name: '東京鐵塔', amount: 1200, location: '日本',
        },
        {
          id: 2, image: 'https://picsum.photos/seed/att-2/400/300', name: '清水寺', amount: 800, location: '日本',
        },
      ];
      const favoriteFoods = [
        {
          id: 1, image: 'https://picsum.photos/seed/food-1/400/300', name: '一蘭拉麵', amount: 300, location: '日本',
        },
      ];
      const favoritePlans = [
        {
          planId: '99',
          userId: '99',
          image: 'https://picsum.photos/seed/fav-p-1/400/300',
          title: '收藏的夢幻之旅',
          userName: '旅遊達人',
          userAvatar: 'https://i.pravatar.cc/150?u=pro',
          likeCount: 999,
          startDate: '2024/06/01',
          endDate: '2024/06/10',
          costPerPerson: 5000,
          isFavorite: true as const,
          tags: ['自然'],
          location: [{ label: '巴黎', value: 'paris' }],
        },
      ];

      const target = userId ? this.current : this.my;

      target.favoriteAttractions = favoriteAttractions;
      target.favoriteFoods = favoriteFoods;
      target.favoritePlans = favoritePlans;
    },
  },
});

export default useProfileStore;
