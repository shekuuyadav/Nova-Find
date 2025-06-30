import { type GeolocateIdentifierOutput } from "@/ai/flows/geolocate-identifier";

export type SearchResult = GeolocateIdentifierOutput & {
  id: string;
  identifier: string;
  timestamp: number;
  summary: string;
};
