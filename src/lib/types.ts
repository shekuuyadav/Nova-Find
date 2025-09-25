import { type GeolocateIdentifierOutput } from "@/ai/flows/geolocate-identifier";
import { type GetDirectionsOutput } from "@/ai/flows/get-directions";

export type SearchResult = GeolocateIdentifierOutput & {
  id: string;
  identifier: string;
  timestamp: number;
  summary: string;
};

export type Direction = GetDirectionsOutput["directions"][0];
