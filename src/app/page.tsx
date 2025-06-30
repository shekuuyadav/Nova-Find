"use client";

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Globe, Loader2, BotMessageSquare } from 'lucide-react';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarSeparator,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { Logo } from '@/components/novafind/logo';
import { TrackingForm } from '@/components/novafind/tracking-form';
import { HistoryPanel } from '@/components/novafind/history-panel';
import { MapPlaceholder } from '@/components/novafind/map-placeholder';
import { LocationDetails } from '@/components/novafind/location-details';
import { useHistory } from '@/hooks/use-history';
import { getLocationAction } from '@/lib/actions';
import { type SearchResult } from '@/lib/types';

export default function Home() {
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { history, addHistoryItem, clearHistory, isLoaded } = useHistory();

  const handleSearch = async (identifier: string) => {
    setIsLoading(true);
    setSearchResult(null);

    const result = await getLocationAction(identifier);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.data) {
      const newResult: SearchResult = {
        id: new Date().toISOString(),
        timestamp: Date.now(),
        ...result.data,
      };
      setSearchResult(newResult);
      addHistoryItem(newResult);
    }
    setIsLoading(false);
  };

  const handleSelectHistory = (item: SearchResult) => {
    handleSearch(item.identifier);
  };
  
  const InitialState = () => (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm bg-card/50">
      <div className="flex flex-col items-center gap-4 text-center p-8">
        <div className="p-4 bg-primary/10 rounded-full">
          <Globe className="size-16 text-primary" />
        </div>
        <h3 className="text-2xl font-bold tracking-tight">Geolocate with Precision</h3>
        <p className="text-muted-foreground max-w-md">
          Enter an identifier like a phone number, IP address, or IMEI to begin tracking. Our AI will find its location.
        </p>
      </div>
    </div>
  );

  const LoadingState = () => (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3 space-y-6">
        <Card>
          <CardHeader>
             <Skeleton className="h-7 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full rounded-md" />
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <BotMessageSquare className="size-5 text-primary" />
                <CardTitle>AI Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
             <Skeleton className="h-7 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <SidebarProvider defaultOpen>
      <div className="dark">
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <TrackingForm onSearch={handleSearch} isLoading={isLoading} />
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup className="flex-1 overflow-auto">
              {isLoaded && (
                <HistoryPanel
                  history={history}
                  onSelect={handleSelectHistory}
                  onClear={clearHistory}
                />
              )}
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </div>
      <SidebarInset>
        <main className="flex min-h-svh flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6 lg:p-8">
          {!searchResult && !isLoading && <InitialState />}
          {isLoading && <LoadingState />}
          {searchResult && !isLoading && (
            <div className="grid gap-6 lg:grid-cols-5 animate-in fade-in-50">
              <div className="lg:col-span-3 space-y-6">
                 <MapPlaceholder location={searchResult} />
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-2">
                        <BotMessageSquare className="size-5 text-primary" />
                        <CardTitle>AI Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{searchResult.summary}</p>
                    </CardContent>
                </Card>
              </div>
              <div className="lg:col-span-2">
                <LocationDetails location={searchResult} onRetrack={handleSearch} />
              </div>
            </div>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
