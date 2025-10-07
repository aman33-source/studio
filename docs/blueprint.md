# **App Name**: Nirikshan

## Core Features:

- User Authentication: Secure sign-up and sign-in using Firebase Authentication with email/password and role selection (User/Admin).
- Complaint Submission: Form for users to lodge complaints with fields for name, place, department (dropdown), complaint type, and description. Option to upload images or videos.
- Complaint Storage: Store complaint data in Firebase Firestore, tagged with user info and complaint ID.
- View Complaint Status: Display submitted complaints with current progress (Pending, In Review, Resolved) on the user dashboard.
- Admin Complaint Management: Admin dashboard to view all complaints, filter by department or status, update complaint statuses, add remarks, or delete inappropriate submissions.
- Profile Management: Profile section for both Admin and Users (show name, email, and role), including a logout option.
- Resolution Prediction: AI tool using historical complaint data to estimate the time to resolve for similar future complaints. Factors include complaint type, department, and description.

## Style Guidelines:

- Primary color: Sky blue (#87CEEB) for a calm, trustworthy feel.
- Background color: Very light cyan (#E0FFFF) to provide a clean backdrop.
- Accent color: Teal (#008080) to highlight important actions and interactive elements.
- Body and headline font: 'PT Sans' (sans-serif) for a modern yet approachable style.
- Use clean, professional icons from a library like Material Icons or FontAwesome for a consistent visual language.
- Card-based layouts for dashboards to organize complaints and user data effectively.
- Subtle transitions and animations to improve user experience and provide feedback during interactions.