import { Place } from "@/components/Planbox/PlanContent"


type Plan = {
  startDate : string,
  endDate : string
}

export type NormalPlanboxType = {
    nickname: string,
    commentCount: number,
    scrapCount: number,
    postId : string,
    places : Place[],
    plan: Plan
    regionName : string,
    startDate : string,
    endDate: string,
    onRemove: (postId: string) => void;
}

export type BusPoint = {
  metaData: {
    plan: {
      itineraries: Itinerary[];
    };
  };
};

type Itinerary = {
  fare: {
    regular: any; // 필요에 따라 상세히 정의 가능
  };
  legs: Leg[];
  pathType: number;
  totalDistance: number;
  totalTime: number;
  totalWalkDistance: number;
  totalWalkTime: number;
  transferCount: number;
};

type Leg = {
  mode: 'WALK' | 'BUS';
  sectionTime: number;
  distance: number;
  start: Location;
  end: Location;
  steps?: Step[]; // WALK일 때 존재
  passShape?: {
    linestring: string;
  }; // BUS일 때 존재
  passStopList?: {
    stationList: any[]; // 필요시 구체화
  };
  route?: string;
  routeColor?: string;
  type: number;
};

type Step = {
  streetName: string;
  distance: number;
  description: string;
  linestring: string;
};

type Location = {
  name: string;
  lon: number;
  lat: number;
};

export type LegInfo = {
  type: 'WALK' | 'BUS';
  time: number;
  routeName?: string; 
  startName?: string;
  endName?: string;
  end : {name: string, x: number, y : number}
  start: {name: string, x: number, y : number}
};
