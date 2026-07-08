import { defineStore } from 'pinia';

export interface Article {
  id: number;
  title: string;
  image: string;
  content: string;
  date: string;
  tags?: ('transit' | 'dining' | 'activity' | 'attraction' | 'stay')[];
}

const useArticleStore = defineStore('article', {
  state: () => ({
    articles: [] as Article[],
  }),
  actions: {
    init () {
      this.articles = Array.from({ length: 4 }, (_, i) => {
        const date = new Date();
        const types: ('transit' | 'dining' | 'activity' | 'attraction' | 'stay')[] = ['transit', 'dining', 'activity', 'attraction', 'stay'];

        date.setDate(date.getDate() - i);

        const randomTags = types.filter(() => Math.random() > 0.5);

        return {
          id: i + 1,
          title: `精選文章 ${i + 1}: 如何規劃你的完美旅程`,
          image: `https://picsum.photos/seed/article-${i + 1}/800/450`,
          content: `這是關於第 ${i + 1} 篇文章的內容摘要，探索更多旅遊技巧與景點介紹...`,
          date: date.toISOString().split('T')[0].replace(/-/g, '/'),
          tags: randomTags.length > 0 ? randomTags : [types[Math.floor(Math.random() * types.length)]],
        };
      });
    },
  },
});

export default useArticleStore;
