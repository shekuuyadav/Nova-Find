import { MapPin, Target, Percent, Globe, RefreshCw } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { type SearchResult } from '@/lib/types';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

type LocationDetailsProps = {
  location: SearchResult;
  onRetrack: (identifier: string) => void;
};

const DetailItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
    <div className="flex items-start gap-4">
        <div className="p-2 bg-muted rounded-md mt-1">{icon}</div>
        <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-lg font-semibold">{value}</p>
        </div>
    </div>
)

export function LocationDetails({ location, onRetrack }: LocationDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Location Details</CardTitle>
        <CardDescription>
            For identifier: <Badge variant="secondary" className="font-mono">{location.identifier}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <DetailItem 
            icon={<MapPin className="size-5 text-primary" />}
            label="Estimated Address"
            value={location.estimatedAddress}
        />
         <DetailItem 
            icon={<Globe className="size-5 text-primary" />}
            label="Coordinates"
            value={`${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`}
        />
        <DetailItem 
            icon={<Target className="size-5 text-primary" />}
            label="Confidence"
            value={`${(location.confidence * 100).toFixed(0)}%`}
        />
      </CardContent>
      <CardFooter>
        <Button onClick={() => onRetrack(location.identifier)} className="w-full">
            <RefreshCw />
            <span>Retrack Location</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
