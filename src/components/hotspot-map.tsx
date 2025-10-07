"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function HotspotMap() {
  
  return (
    <Card className="w-full h-full shadow-lg">
      <CardHeader>
        <CardTitle>Complaint Hotspots</CardTitle>
        <CardDescription>
          Map visualization is currently unavailable.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Map Feature Disabled</AlertTitle>
          <AlertDescription>
            The map integration has been temporarily removed to resolve application issues.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
