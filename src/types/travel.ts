export type TravelType = {
  transit: 'transit';
  dining: 'dining'
  attraction: 'attraction';
  shopping: 'shopping';
  stay: 'stay';
  activity: 'activity';
  backup: 'backup';
};

export const TravelLabel = {
  transit: '交通運輸',
  dining: '餐飲美食',
  attraction: '景點門票',
  shopping: '購物行程',
  stay: '住宿安排',
  activity: '體驗活動',
  backup: '備用計畫',
};

type BaseTravel = {
  id: number;
  time?: number;
  isNested?: boolean;
};

type TransitTravel = BaseTravel & {
  departureLocation: string;
  destinationLocation: string;
  isBooked: boolean;
  stratTime?: string;
  endTime?: string;
  amount: number;
};

type DiningTravel = BaseTravel & {
  restaurantName: string;
  amount: number;
  tel: string;
  isBooked: boolean;
};

type AttractionTravel = BaseTravel & {
  name: string;
  amount: number;
  isBooked: boolean;
  detailList?: {
    name: string;
    content?: string;
  }[];
};

type ShoppingTravel = BaseTravel & {
  name: string;
  amount: number;
  shopList?: {
    name: string;
    products: {
      name: string;
      amount: number;
      img: string;
      isBought: boolean;
    }[] | [];
  }[];
};

type StayTravel = BaseTravel & {
  name: string;
  amount: number;
  checkInTime: string;
  checkOutTime: string;
  isBooked: boolean;
};

type ActivityTravel = BaseTravel & {
  name: string;
  location: string;
  amount: number;
  isBooked: boolean;
};

type BackupTravel = { id: number } & (
  {
    travelType?: TravelType['activity'];
    draft?: ActivityTravel;
  }
  | {
    travelType?: TravelType['dining'];
    draft?: DiningTravel;
  }
  | {
    travelType?: TravelType['attraction'];
    draft?: AttractionTravel;
  }
  | {
    travelType?: TravelType['shopping'];
    draft?: ShoppingTravel;
  }
  | {
    travelType?: TravelType['stay'];
    draft?: StayTravel;
  }
  | {
    travelType?: TravelType['transit'];
    draft?: TransitTravel;
  }
);

export type {
  BaseTravel,
  TransitTravel,
  DiningTravel,
  AttractionTravel,
  ShoppingTravel,
  StayTravel,
  ActivityTravel,
  BackupTravel,
};
