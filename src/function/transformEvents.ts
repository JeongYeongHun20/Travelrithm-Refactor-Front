import { Place } from "@/components/PlanSection/ResultLeftSection";
import { LegInfo } from "../../types/PlanType";

type RawEvent = {
  title: string;
  start: string;
  end: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  address: string
};

export type FullCalendarEvent = {
  title: string;
  start: string;
  end: string;
  extendedProps: {
    description: string;
    location: string;
    latitude: number;
    longitude: number;
  };
  address: string
};

export function transformEvents(rawEvents: RawEvent[]): FullCalendarEvent[] {
  return rawEvents.map(event => ({
    title: event.title,
    start: event.start,
    end: event.end,
    extendedProps: {
      description: event.description,
      location: event.location,
      latitude: event.latitude,
      longitude: event.longitude
    },
    address: event.address
  }));
}

export function formatKoreanDate(dateString : string) {
  const [year, month, day] = dateString.split('-');
  return `${year}년 ${month}월 ${day}일`;
}



interface Location {
  x: number; // longitude
  y: number; // latitude
}

interface RawPlace {
  keyword: string;
  locations: Location;
}

interface RawDayGroup {
  day: number;
  content: RawPlace[];
}

interface PlaceDto {
  placeId: number | null;
  placeName: string;
  placeAddress: string;
  lat: number;
  lng: number;
  memo: string;
  day: number;
  sequence: number;
  category: string;
}

export function convertToPlaceDtoList(data: RawDayGroup[]): PlaceDto[] {
  const result: PlaceDto[] = [];

  data.forEach((dayItem) => {
    dayItem.content.forEach((place, sequenceIndex) => {
      result.push({
        placeId: null,
        placeName: place.keyword,
        placeAddress: "",
        lat: place.locations.y,
        lng: place.locations.x,
        memo: "",
        day: dayItem.day,
        sequence: sequenceIndex,
        category: ""
      });
    });
  });

  return result;
}

export const mapCompanionTypeToEnum = (korType: string): "none" | "couple" | "family" | "friend" => {
  switch (korType) {
    case "솔로":
      return "none";
    case "연인":
      return "couple";
    case "가족":
      return "family";
    case "친구":
      return "friend";
    default:
      throw new Error(`Unknown companion type: ${korType}`);
  }
};

export const mapTravelPurposeToEnum = (korPurpose: string): "nature" | "activity" | "culture" => {
  switch (korPurpose) {
    case "자연":
      return "nature";
    case "액티비티":
      return "activity";
    case "문화" :
      return "culture"
    default:
      throw new Error(`Unknown travel purpose: ${korPurpose}`);
  }
};

export const mapTravelTasteToEnum = (korTaste: string): "family_trip" | "friendship_trip" | "solo_trip" | "date" => {
  switch (korTaste) {
    case "가족여행":
      return "family_trip";
    case "우정여행":
      return "friendship_trip";
    case "솔로여행":
      return "solo_trip";
    case "데이트":
      return "date";
    default:
      throw new Error(`Unknown travel taste: ${korTaste}`);
  }
};
