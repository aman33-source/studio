"use client";

import Map, { Marker } from 'react-map-gl';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { complaints } from '@/lib/data';
import { MapPin } from 'lucide-react';

// IMPORTANT: You need to add your Mapbox access token to your environment variables.
// Create a .env.local file in the root of your project and add:
// NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN='your_token_here'

export function HotspotMap() {
  return (
    <Card className="w-full h-full shadow-lg">
      <CardHeader>
        <CardTitle>Complaint Hotspots</CardTitle>
      </CardHeader>
      <CardContent className="h-[500px] p-0 rounded-b-lg overflow-hidden">
        <Map
          mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}
          initialViewState={{
            longitude: -118.2437,
            latitude: 34.0522,
            zoom: 10
          }}
          style={{width: '100%', height: '100%'}}
          mapStyle="mapbox://styles/mapbox/streets-v12"
        >
          {complaints.map(complaint => (
             complaint.latitude && complaint.longitude && (
              <Marker 
                key={complaint.id}
                longitude={complaint.longitude}
                latitude={complaint.latitude}
                anchor="bottom" 
              >
                <MapPin className="h-6 w-6 text-primary fill-primary/50" />
              </Marker>
            )
          ))}
        </Map>
      </CardContent>
    </Card>
  );
}
