"use client";

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { BotMessageSquare, Settings, Map, LocateFixed, Route, Loader2, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';

import { MapPlaceholder } from '@/components/novafind/map-placeholder';
import { LocationDetails } from '@/components/novafind/location-details';
import { HistoryPanel } from '@/components/novafind/history-panel';
import { useHistory } from '@/hooks/use-history';
import { getLocationAction, getDirectionsAction } from '@/lib/actions';
import { type SearchResult, type Direction } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/novafind/logo';
import { Separator } from '@/components/ui/separator';
import { TrackingForm } from '@/components/novafind/tracking-form';

const AnimatedGlobe = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-125 -125 250 250"
      width="200"
      height="200"
      className="drop-shadow-lg"
    >
      <defs>
        <path
          id="land"
          d="M-52 32l-4-4-4-4c-6-1-10 0-10-5-2-12 0-24 5-34 2-5 0-9-5-10-5-1-10 1-14 4l-4 3-4 4-2 3-2 3-2 4-3 3-3 2-4 2-4 1-4 1-3 1-3 0-3-1-3-1-3-2-2-3-2-4-2-5-2-5-3-4-4-3-5-2-5-2-6-1-7 0-7 1-6 2-5 3-4 4-4 5-3 5-3 6-3 6-2 6-2 7-1 7-1 7 0 6 0 6 1 5 1 5 1 4 2 4 2 3 2 3 3 2 4 1 4 1 5 0 5 0 5-1 5-1 4-2 4-2 3-3 2-4 2-4 1-4 1-4 0-4 0-3 1-3 1-2 2-2 3-2 4-1 4-1 5 0 5 0 5 1 5 1 4 2 3 2 3 3 2 4 2 4 1 4 1 4 0 4 0 3-1 3-1 2-2 2-3 2-4 1-4 1-5 0-5 0-5-1-5-1-4-2-3-2-3-3-2-4-2-4-1-4-1-4 0-4 0-3 1-3 1-2 2-2 3-2 4-1 4-1 5 0 5 0 5 1 5 1 4 2 3 2 3 3 2 4 2 4 1 4 1 4 0 4 0 3-1 3-1 2-2 2-3 2-4 1-4 1-5 0-5z"
          fill="hsl(var(--primary))"
          opacity="0.5"
        />
        <clipPath id="clip">
          <circle cx="0" cy="0" r="100" />
        </clipPath>
      </defs>
      <circle cx="0" cy="0" r="100" fill="hsl(var(--primary) / 0.1)" />
      <g clipPath="url(#clip)">
        <g>
          <use href="#land" />
          <use href="#land" transform="translate(200 0)" />
          <animateTransform
            attributeName="transform"
            type="translate"
            from="0 0"
            to="-200 0"
            dur="20s"
            repeatCount="indefinite"
          />
        </g>
      </g>
      <circle
        cx="0"
        cy="0"
        r="100"
        stroke="hsl(var(--primary))"
        strokeWidth="1"
        fill="none"
        opacity="0.2"
      />
    </svg>
  );


export default function Home() {
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { history, addHistoryItem, clearHistory } = useHistory();

  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');
  const [directions, setDirections] = useState<Direction[] | null>(null);
  const [isGettingDirections, setIsGettingDirections] = useState(false);

  const handleSearch = async (identifier: string) => {
    if (!identifier) {
      setSearchResult(null);
      setIsLoading(false);
      return;
    }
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
      setEndLocation(newResult.estimatedAddress);
    }
    setIsLoading(false);
  };
  
  const handleHistorySelect = (item: SearchResult) => {
    setSearchResult(item);
    setEndLocation(item.estimatedAddress);
  }

  const handleGetDirections = async (e: React.FormEvent) => {
    e.preventDefault();
    if (startLocation && endLocation) {
        setIsGettingDirections(true);
        setDirections(null);
        const result = await getDirectionsAction(startLocation, endLocation);
        setIsGettingDirections(false);

        if (result.error) {
            toast({
                variant: "destructive",
                title: "Directions Error",
                description: result.error,
            });
        } else if (result.directions) {
            setDirections(result.directions);
        }

    } else {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please provide both a start and destination location.',
        })
    }
  }

  const handleUseMyCurrentLocation = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const { latitude, longitude } = position.coords;
            // You can use a reverse geocoding service here to get address from coords,
            // but for simplicity, we'll just use the coordinates.
            setStartLocation(`${latitude}, ${longitude}`);
        }, (error) => {
            toast({
                variant: 'destructive',
                title: 'Geolocation Error',
                description: error.message,
            })
        })
    } else {
        toast({
            variant: 'destructive',
            title: 'Unsupported',
            description: "Geolocation is not supported by this browser.",
        })
    }
  }
  
  const resetDirections = () => {
    setDirections(null);
  }

  const InitialState = () => (
    <div className="flex flex-1 items-center justify-center rounded-lg">
      <div className="flex flex-col items-center gap-8 text-center p-8 w-full max-w-md">
        <AnimatedGlobe />
        <div className="w-full space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter">Welcome to NOVAFind</h1>
            <p className="text-muted-foreground">Enter an identifier below to begin tracking.</p>
        </div>
        <TrackingForm onSearch={handleSearch} isLoading={isLoading} />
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
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
            <Logo />
        </SidebarHeader>
        <SidebarContent className="p-2">
          <HistoryPanel history={history} onSelect={handleHistorySelect} onClear={clearHistory} />
        </SidebarContent>
        <SidebarFooter>
          <Separator />
          <SidebarMenu>
            <Dialog open={directionsOpen} onOpenChange={(open) => { setDirectionsOpen(open); if (!open) resetDirections(); }}>
              <DialogTrigger asChild>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <Map />
                        Directions
                    </SidebarMenuButton>
                </SidebarMenuItem>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Get Directions</DialogTitle>
                  <DialogDescription>Find the best route to your destination.</DialogDescription>
                </DialogHeader>
                {!directions && !isGettingDirections && (
                  <form onSubmit={handleGetDirections} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="start">Your Location</Label>
                      <div className="flex items-center gap-2">
                        <Input 
                          id="start" 
                          placeholder="Enter your starting point" 
                          value={startLocation}
                          onChange={(e) => setStartLocation(e.target.value)}
                        />
                        <Button type="button" variant="outline" size="icon" onClick={handleUseMyCurrentLocation} title="Use my current location">
                            <LocateFixed className="size-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="end">Destination</Label>
                      <Input 
                        id="end" 
                        placeholder="Enter your destination"
                        value={endLocation}
                        onChange={(e) => setEndLocation(e.target.value)}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="w-full">
                        Get Directions
                      </Button>
                    </DialogFooter>
                  </form>
                )}
                {isGettingDirections && (
                    <div className="flex items-center justify-center p-12">
                        <Loader2 className="size-8 animate-spin text-primary" />
                        <p className="ml-4 text-muted-foreground">Calculating route...</p>
                    </div>
                )}
                {directions && (
                    <div className="space-y-4">
                        <ScrollArea className="h-72 w-full">
                           <div className="p-1">
                             {directions.map((dir) => (
                                <div key={dir.step} className="flex items-start gap-4 p-2 rounded-md hover:bg-muted">
                                    <div className="flex-shrink-0 flex flex-col items-center justify-center bg-primary text-primary-foreground rounded-full size-10">
                                        <Route className="size-4" />
                                        <span className="text-xs font-bold">{dir.step}</span>
                                    </div>
                                    <div className="flex-1">
                                        <p>{dir.instruction}</p>
                                        {dir.distance && <p className="text-sm text-muted-foreground">{dir.distance}</p>}
                                    </div>
                                </div>
                            ))}
                           </div>
                        </ScrollArea>
                        <DialogFooter>
                            <Button variant="outline" onClick={resetDirections}>
                                New Search
                            </Button>
                        </DialogFooter>
                    </div>
                )}
              </DialogContent>
            </Dialog>
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
                <DialogTrigger asChild>
                    <SidebarMenuItem>
                        <SidebarMenuButton>
                            <Settings />
                            Settings
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Settings</DialogTitle>
                        <DialogDescription>
                            Manage your application settings here.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <p className="text-center text-muted-foreground">
                            Settings will be available in a future update.
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="flex min-h-svh flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6 lg:p-8 bg-background">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
          </div>
          {!searchResult && !isLoading && <InitialState />}
          {isLoading && !searchResult && <LoadingState />}
          {searchResult && (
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
