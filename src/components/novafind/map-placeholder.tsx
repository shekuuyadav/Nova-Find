"use client";

import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type SearchResult } from '@/lib/types';
import { Badge } from '../ui/badge';

type MapPlaceholderProps = {
  location: SearchResult;
};

export function MapPlaceholder({ location }: MapPlaceholderProps) {
  return (
    <Card className="relative overflow-hidden">
        <CardHeader>
            <CardTitle>Geographic Location</CardTitle>
        </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-video w-full relative">
          <Image
            src="https://placehold.co/1200x800.png"
            alt="Map"
            data-ai-hint="world map"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="relative animate-drop-in">
                <MapPin className="size-12 text-accent drop-shadow-lg" fill="currentColor" />
                <MapPin className="size-12 text-accent-foreground/80 absolute top-0 left-0" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
