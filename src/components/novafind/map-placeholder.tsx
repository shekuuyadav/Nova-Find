"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type SearchResult } from '@/lib/types';

type MapPlaceholderProps = {
  location: SearchResult;
};

export function MapPlaceholder({ location }: MapPlaceholderProps) {
  const getBoundingBoxDelta = (confidence: number): number => {
    if (confidence >= 0.9) return 0.005; // Street/block level
    if (confidence >= 0.75) return 0.02; // Neighborhood level
    if (confidence >= 0.6) return 0.1;  // City level
    if (confidence >= 0.4) return 0.5;  // Region level
    if (confidence >= 0.2) return 2;    // State/Province level
    return 10; // Country/Continent level
  };

  const delta = getBoundingBoxDelta(location.confidence);
  const bbox = [
    location.longitude - delta,
    location.latitude - delta,
    location.longitude + delta,
    location.latitude + delta,
  ].join(',');

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${location.latitude},${location.longitude}`;

  return (
    <Card className="relative overflow-hidden">
        <CardHeader>
            <CardTitle>Geographic Location</CardTitle>
        </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-video w-full">
          <iframe
            width="100%"
            height="100%"
            src={mapUrl}
            title={`Map showing approximate location for ${location.identifier}`}
            aria-label={`Map showing approximate location for ${location.identifier}`}
            className="border-0"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
}
