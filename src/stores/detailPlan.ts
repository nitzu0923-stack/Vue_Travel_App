import type { TravelType } from '@/types/travel';
import { defineStore } from 'pinia';

export interface Travel {
  placeId: string;
  travelId: string;
  name: string; // 地點名稱
  type: `${TravelType[keyof TravelType]}`;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string; // 地址
  cost?: number; // 預估花費
  memo?: string; // 備註
}

// 中間層：單日行程
export interface DailyPlan {
  dailyId: string;
  dayNumber: string; // 第幾天 (1, 2, 3...)
  date: string; // 實際日期 (2024-05-01)
  travels: Travel[];
}

// 最外層：整趟旅程的詳細資訊
export interface PlanDetail {
  planId: string;
  title: string;
  coverImage?: string;
  startDate: string;
  endDate: string;
  days: DailyPlan[];
  locations: string[];
  preparation: {
    hasFlightTicket: boolean;
    hasPassport: boolean;
    hasHotel: boolean;
    hasInternet: boolean;
    hasInsurance: boolean;
    hasVisitWebJapan: boolean;
    hasCash: boolean;
  },
  members: {
    userId: string;
    userName: string;
    avatar: string;
    role: 'owner' | 'editor' | 'viewer' | 'helper';
  }[],
  qrcode: string;
}

export interface WishItem {
  placeId: string;
  placeImage: string;
  userId: string;
  userName: string;
  avatar: string;
  title: string;
  type: Exclude<`${TravelType[keyof TravelType]}`, 'backup'>;
  address: string;
}

const useDetailPlanStore = defineStore('detailPlan', {
  state: () => ({
    planDetail: null as PlanDetail | null,
    draftPlanDetail: null as PlanDetail | null,
    wishlist: [] as WishItem[],

  }),
  getters: {
    isExpired: (state) => {
      if (state.planDetail === null) {
        return false;
      }

      const endDate = new Date(state.planDetail?.endDate || '');
      const today = new Date();

      today.setHours(0, 0, 0, 0);

      // todo 暫時修改
      return !(endDate < today);
    },
  },
  actions: {
    async getPlanDetail (planId: string) {
      // 模擬 API 請求
      await new Promise((resolve) => setTimeout(resolve, 500));

      this.planDetail = {
        planId,
        title: '我的東京之旅',
        coverImage: 'https://picsum.photos/seed/tokyo/800/450',
        startDate: '2024-07-01',
        endDate: '2024-07-05',
        locations: ['osaka', 'tokyo'],
        preparation: {
          hasFlightTicket: true,
          hasPassport: true,
          hasHotel: true,
          hasInternet: true,
          hasInsurance: false,
          hasVisitWebJapan: true,
          hasCash: false,
        },
        members: [
          {
            userId: 'user-a',
            userName: 'Alice',
            avatar: 'https://i.pravatar.cc/150?u=user-a',
            role: 'owner',
          },
          {
            userId: 'user-b',
            userName: 'Bob',
            avatar: 'https://i.pravatar.cc/150?u=user-b',
            role: 'editor',
          },
          {
            userId: 'user-c',
            userName: 'Charlie',
            avatar: 'https://i.pravatar.cc/150?u=user-c',
            role: 'viewer',
          },
          {
            userId: 'user-d',
            userName: 'David',
            avatar: 'https://i.pravatar.cc/150?u=user-d',
            role: 'helper',
          },
        ],
        qrcode: 'https://www.google.com/?hl=zh_TW',
        days: [
          {
            dailyId: 'day-1',
            dayNumber: '1',
            date: '2024-07-01',
            travels: [
              {
                placeId: 'place-1',
                travelId: 'travel-1',
                name: '成田國際機場',
                type: 'transit',
                startTime: '08:00',
                endTime: '10:00',
                location: '日本千葉縣成田市',
                cost: 5000,
                memo: '搭乘香草航空',
              },
              {
                placeId: 'place-2',
                travelId: 'travel-2',
                name: '新宿御苑',
                type: 'attraction',
                startTime: '11:00',
                endTime: '13:00',
                location: '日本東京都新宿區',
                cost: 200,
                memo: '賞花',
              },
              {
                placeId: 'place-3',
                travelId: 'travel-3',
                name: '東京車站',
                type: 'transit',
                startTime: '13:30',
                endTime: '14:00',
                location: '日本東京都千代田區',
                memo: '搭乘JR',
              },
              {
                placeId: 'place-4',
                travelId: 'travel-4',
                name: '淺草寺',
                type: 'attraction',
                startTime: '14:30',
                endTime: '16:30',
                location: '日本東京都台東區',
                cost: 0,
                memo: '參拜、逛仲見世商店街',
              },
              {
                placeId: 'place-5',
                travelId: 'travel-5',
                name: '雷門',
                type: 'activity',
                startTime: '16:30',
                endTime: '17:00',
                location: '日本東京都台東區',
                memo: '拍照留念',
              },
              {
                placeId: 'place-6',
                travelId: 'travel-6',
                name: '晴空塔',
                type: 'stay',
                startTime: '17:30',
                endTime: '19:00',
                location: '日本東京都墨田區',
                cost: 3100,
                memo: '登塔看夜景',
              },
              {
                placeId: 'place-7',
                travelId: 'travel-7',
                name: '一蘭拉麵 (淺草店)',
                type: 'dining',
                startTime: '19:30',
                endTime: '20:30',
                location: '日本東京都台東區',
                cost: 1000,
                memo: '晚餐',
              },
            ],
          },
          {
            dailyId: 'day-2',
            dayNumber: '2',
            date: '2024-07-02',
            travels: [
              {
                placeId: 'place-3',
                travelId: 'travel-88',
                name: '築地市場',
                type: 'dining',
                startTime: '09:00',
                endTime: '11:00',
                location: '日本東京都中央區',
                cost: 1500,
                memo: '吃海鮮丼',
              },
            ],
          },
        ],
      };

      this.draftPlanDetail = JSON.parse(JSON.stringify(this.planDetail));
    },

    clearPlanDetail () {
      this.planDetail = null;
    },

    async switchPlanDetail (params: {
      dailyId: string,
      travelIds: string[],
    }) {
      // TODO製作後端後，都交由後端處理
      await new Promise((resolve) => setTimeout(resolve, 300));

      // TODO模擬有機率性失敗
      if (Math.random() < 0.3) {
        this.planDetail = JSON.parse(JSON.stringify(this.draftPlanDetail));

        return false;
      }

      const dailyPlan = this.planDetail!.days.find((day) => day.dailyId === params.dailyId);

      if (dailyPlan) {
        const newTravels = params.travelIds
          .map((id) => dailyPlan.travels.find((travel) => travel.travelId === id))
          .filter((travel) => travel !== undefined) as Travel[];

        dailyPlan.travels = newTravels;
      }

      this.draftPlanDetail = JSON.parse(JSON.stringify(this.planDetail));

      return true;
    },

    async switchPlanDays (days: [string, string]) {
      // TODO製作後端後，都交由後端處理
      await new Promise((resolve) => setTimeout(resolve, 300));

      // TODO製作後端後，都交由後端處理
      const currentDays = [...this.planDetail!.days];

      const day1 = currentDays.find((day) => day.dayNumber === days[0]);
      const day2 = currentDays.find((day) => day.dayNumber === days[1]);

      if (day1 && day2) {
        const tempTravels = day1.travels;

        day1.travels = day2.travels;
        day2.travels = tempTravels;
      }

      this.planDetail!.days = currentDays;
      this.draftPlanDetail = JSON.parse(JSON.stringify(this.planDetail));

      return true;
    },

    async addTravelDays () {
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (!this.planDetail) {
        return;
      }

      const lastDay = this.planDetail.days[this.planDetail.days.length - 1]!;
      const lastDayNumber = parseInt(lastDay.dayNumber, 10);
      const newDayNumber = (lastDayNumber + 1).toString();
      const lastDate = new Date(lastDay.date);

      lastDate.setDate(lastDate.getDate() + 1);

      const newDate = lastDate.toISOString().split('T')[0]!;

      const newDailyPlan: DailyPlan = {
        dailyId: `day-${newDayNumber}`,
        dayNumber: newDayNumber,
        date: newDate,
        travels: [],
      };

      this.planDetail.days.push(newDailyPlan);

      this.draftPlanDetail = JSON.parse(JSON.stringify(this.planDetail));
    },

    async minusTravelDays (params: string[]) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (!this.planDetail) {
        return;
      }

      const remainingDays = this.planDetail.days.filter(
        (day) => !params.includes(day.dayNumber),
      );

      // Re-number the remaining days
      this.planDetail.days = remainingDays.map((day, index) => ({
        ...day,
        dayNumber: (index + 1).toString(),
      }));

      // console.log(this.planDetail.days); // Removed for production code

      this.draftPlanDetail = JSON.parse(JSON.stringify(this.planDetail));
    },

    async getWishlist () {
      await new Promise((resolve) => setTimeout(resolve, 300));

      this.wishlist = [
        {
          placeId: 'wish-1',
          placeImage: 'https://picsum.photos/seed/wish-1/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '東京迪士尼樂園',
          type: 'attraction',
          address: '日本千葉縣浦安市',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-a',
          userName: 'Alice',
          avatar: 'https://i.pravatar.cc/150?u=user-a',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-2',
          placeImage: 'https://picsum.photos/seed/wish-2/400/300',
          userId: 'user-b',
          userName: 'Bob',
          avatar: 'https://i.pravatar.cc/150?u=user-b',
          title: '大阪環球影城',
          type: 'attraction',
          address: '日本大阪府大阪市此花區',
        },
        {
          placeId: 'wish-3',
          placeImage: 'https://picsum.photos/seed/wish-3/400/300',
          userId: 'user-c',
          userName: 'Charlie',
          avatar: 'https://i.pravatar.cc/150?u=user-c',
          title: '京都嵐山',
          type: 'attraction',
          address: '日本京都府京都市右京區',
        },
      ];
    },

    async addWishingWell (params: WishItem) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      this.wishlist.push(params);
    },

    async removeWishingItem (placeId: string) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      this.wishlist = this.wishlist.filter((item) => item.placeId !== placeId);
    },

    async invite (userName: string, role: 'editor' | 'viewer' | 'helper') {
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (!this.planDetail) {
        return;
      }

      this.planDetail.members.push({
        userId: `user-${Math.random().toString(36).substring(7)}`,
        userName,
        avatar: `https://i.pravatar.cc/150?u=${userName}`,
        role,
      });

      this.draftPlanDetail = JSON.parse(JSON.stringify(this.planDetail));
    },
  },
});

export default useDetailPlanStore;
