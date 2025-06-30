"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type SearchResult } from '@/lib/types';

type MapPlaceholderProps = {
  location: SearchResult;
};

export function MapPlaceholder({ location }: MapPlaceholderProps) {
  // Adjust zoom level based on confidence. Higher confidence -> higher zoom.
  const getZoomLevel = (confidence: number): number => {
    if (confidence >= 0.9) return 14;
    if (confidence >= 0.75) return 12;
    if (confidence >= 0.6) return 10;
    if (confidence >= 0.4) return 7;
    if (confidence >= 0.2) return 4;
    return 2; // World view for very low confidence
  };

  const zoom = getZoomLevel(location.confidence);
  // Using OpenStreetMap static map API which doesn't require a key for basic use.
  const mapUrl = `https://static-map.openstreetmap.de/staticmap.php?center=${location.latitude},${location.longitude}&zoom=${zoom}&size=1200x800&maptype=mapnik&markers=${location.latitude},${location.longitude},ltmarker-red`;

  return (
    <Card className="relative overflow-hidden">
        <CardHeader>
            <CardTitle>Geographic Location</CardTitle>
        </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-video w-full relative">
          <Image
            src={mapUrl}
            alt={`Map showing approximate location for ${location.identifier}`}
            data-ai-hint="map location"
            fill
            className="object-cover"
          />
        </div>
      </CardContent>
    </Card>
  );
}
