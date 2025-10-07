export const departments = [
  "Public Works Department",
  "Health Department",
  "Education Department",
  "Police Department",
  "Revenue Department",
  "Water Authority",
  "Electricity Board",
  "Transport Department",
  "Sanitation",
];

export const complaintTypes = [
    "Service Issue",
    "Corruption",
    "Request",
    "Infrastructure",
    "Other"
]

export type Complaint = {
  id: string;
  userName: string;
  department: string;
  complaintType: string;
  status: "Pending" | "In Review" | "Resolved";
  submittedAt: string;
  description: string;
  place?: string;
  latitude?: number;
  longitude?: number;
  remarks?: string;
};

export type Review = {
  id: string;
  complaintId: string;
  userId: string;
  rating: number;
  comment: string;
  submittedAt: string;
};

export const complaints: Complaint[] = [
  {
    id: "CMP-001",
    userName: "John Doe",
    department: "Public Works Department",
    complaintType: "Pothole on Main Street",
    status: "Resolved",
    submittedAt: "2023-10-01T10:00:00Z",
    description: "There is a large pothole on Main Street causing traffic issues.",
    place: "Springfield",
    latitude: 34.0522,
    longitude: -118.2437,
    remarks: "The pothole has been repaired as of 2023-10-03. The issue is now marked as resolved."
  },
  {
    id: "CMP-002",
    userName: "Jane Smith",
    department: "Water Authority",
    complaintType: "No water supply",
    status: "In Review",
    submittedAt: "2023-10-05T14:30:00Z",
    description: "There has been no water supply in our area for the past 2 days.",
    place: "Rivertown",
    latitude: 34.0522,
    longitude: -118.2437,
    remarks: "We are investigating a potential pipeline leak. A water tanker has been dispatched to the area as a temporary measure."
  },
  {
    id: "CMP-003",
    userName: "Peter Jones",
    department: "Health Department",
    complaintType: "Improper waste disposal",
    status: "Pending",
    submittedAt: "2023-10-06T09:00:00Z",
    description: "Waste is not being collected regularly in our locality.",
    place: "Green Valley",
    latitude: 34.0522,
    longitude: -118.2437,
    remarks: ""
  },
  {
    id: "CMP-004",
    userName: "Mary Williams",
    department: "Electricity Board",
    complaintType: "Frequent power cuts",
    status: "Resolved",
    submittedAt: "2023-10-06T11:00:00Z",
    description: "We are experiencing frequent power cuts without any prior notice.",
    place: "Hillside",
    latitude: 34.1522,
    longitude: -118.3437,
    remarks: "Scheduled maintenance is underway. Power should be stabilized by the end of the day."
  },
    {
    id: "CMP-005",
    userName: "David Brown",
    department: "Police Department",
    complaintType: "Noise pollution",
    status: "Pending",
    submittedAt: "2023-10-07T18:00:00Z",
    description: "Loud music being played late at night in the neighborhood.",
    place: "Lakeside",
    latitude: 34.1522,
    longitude: -118.3437,
    remarks: ""
  },
   {
    id: "CMP-006",
    userName: "John Doe",
    department: "Education Department",
    complaintType: "Teacher absenteeism",
    status: "Pending",
    submittedAt: "2023-10-08T12:00:00Z",
    description: "A teacher at the local government school is consistently absent.",
    place: "Springfield",
    latitude: 34.0522,
    longitude: -118.2437,
    remarks: ""
  },
];

export const reviews: Review[] = [
  {
    id: "REV-001",
    complaintId: "CMP-001",
    userId: "user-john-doe",
    rating: 4,
    comment: "The pothole was fixed quickly, but the finishing could have been better.",
    submittedAt: "2023-10-04T11:00:00Z"
  },
   {
    id: "REV-002",
    complaintId: "CMP-004",
    userId: "user-mary-williams",
    rating: 3,
    comment: "The power is back, but the communication during the outage was poor.",
    submittedAt: "2023-10-07T09:00:00Z"
  }
];
