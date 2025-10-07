"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, MapPin } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import 'mapbox-gl/dist/mapbox-gl.css';
import Map, { Marker, Popup } from 'react-map-gl';
import { Complaint } from "@/lib/data";
import { useState } from "react";

// IMPORTANT: You need to add your Mapbox access token to your .env.local file
// as NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

type HotspotMapProps = {
  complaints: Complaint[];
};

export function HotspotMap({ complaints }: HotspotMapProps) {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  const validComplaints = complaints.filter(c => c.latitude && c.longitude);

  const initialViewState = {
    latitude: validComplaints[0]?.latitude || 34.0522,
    longitude: validComplaints[0]?.longitude || -118.2437,
    zoom: 10
  };

  if (!MAPBOX_TOKEN) {
    return (
      <Card className="w-full h-full shadow-lg">
        <CardHeader>
          <CardTitle>Complaint Hotspots</CardTitle>
          <CardDescription>
            Map visualization requires configuration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Map Configuration Needed</AlertTitle>
            <AlertDescription>
              Please add your Mapbox access token to a `.env.local` file as `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` to enable the map.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full h-full shadow-lg overflow-hidden">
      <Map
        initialViewState={initialViewState}
        style={{width: '100%', height: 500}}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={MAPBOX_TOKEN}
      >
        {validComplaints.map(complaint => (
          <Marker
            key={complaint.id}
            latitude={complaint.latitude!}
            longitude={complaint.longitude!}
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              setSelectedComplaint(complaint);
            }}
          >
            <MapPin className="h-6 w-6 text-primary cursor-pointer" />
          </Marker>
        ))}

        {selectedComplaint && (
          <Popup
            longitude={selectedComplaint.longitude!}
            latitude={selectedComplaint.latitude!}
            onClose={() => setSelectedComplaint(null)}
            anchor="top"
            closeOnClick={false}
          >
            <div className="p-2">
              <h3 className="font-bold">{selectedComplaint.complaintType}</h3>
              <p className="text-sm">{selectedComplaint.department}</p>
              <p className="text-xs text-muted-foreground">{selectedComplaint.place}</p>
            </div>
          </Popup>
        )}
      </Map>
    </Card>
  );
}
