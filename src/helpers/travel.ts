import type { TravelType } from '@/types/travel';

const travels: { type: TravelType[keyof TravelType]; label: string }[] = [
  { type: 'attraction', label: '景點' },
  { type: 'dining', label: '餐飲' },
  { type: 'shopping', label: '購物' },
  { type: 'activity', label: '活動' },
  { type: 'transit', label: '交通' },
  { type: 'stay', label: '住宿' },
  { type: 'backup', label: '備案' },
];

export default travels;
