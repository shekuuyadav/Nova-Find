'use server';

import { geolocateIdentifier } from "@/ai/flows/geolocate-identifier";
import { summarizeLocationData } from "@/ai/flows/summarize-location-data";
import { getDirections } from "@/ai/flows/get-directions";

export async function getLocationAction(identifier: string) {
  if (!identifier) {
    return { error: "Identifier cannot be empty." };
  }

  try {
    const locationData = await geolocateIdentifier({ identifier });

    if (!locationData || typeof locationData.latitude === 'undefined' || typeof locationData.longitude === 'undefined') {
      return { error: "Could not find location for the given identifier. Please check the input and try again." };
    }

    const locationString = `Lat: ${locationData.latitude}, Lon: ${locationData.longitude}, Address: ${locationData.estimatedAddress}, Confidence: ${locationData.confidence}`;
    const { summary } = await summarizeLocationData({ locationData: locationString });

    return {
      data: {
        ...locationData,
        identifier,
        summary,
      },
    };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    console.error(e);
    return { error: `Failed to geolocate. ${errorMessage}` };
  }
}

export async function getDirectionsAction(start: string, end: string) {
    if (!start || !end) {
        return { error: "Start and end locations are required." };
    }

    try {
        const result = await getDirections({ start, end });
        return { directions: result.directions };
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
        console.error(e);
        return { error: `Failed to get directions. ${errorMessage}` };
    }
}
