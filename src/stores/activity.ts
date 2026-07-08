import { defineStore } from 'pinia';

export interface Activity {
  id: number;
  title: string;
  image: string;
  priority: 1 | 2 | 3;
}

const useActivityStore = defineStore('activity', {
  state: () => ({
    activities: [] as Activity[],
  }),
  actions: {
    init () {
      this.activities = Array.from({ length: 11 }, (_, i) => {
        let priority: 1 | 2 | 3 = 3;
        let size = '400/400';

        if (i === 0) {
          priority = 1;
          size = '800/800';
        } else if (i >= 1 && i <= 4) {
          priority = 2;
          size = i % 2 === 1 ? '800/400' : '400/800';
        }

        return {
          id: i + 1,
          title: `熱門活動 ${i + 1}`,
          image: `https://picsum.photos/seed/activity-${i + 1}/${size}`,
          priority,
        };
      });
    },
  },
});

export default useActivityStore;
