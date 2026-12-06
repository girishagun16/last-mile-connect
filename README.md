Last Mile Connect - Complete Backend & Platform Documentation

Last Mile Connect is a specialized rural logistics platform connecting small businesses, farmers, and rural entrepreneurs with local transport and delivery partners (mini-trucks, pickups, tractor-trolleys) for last-mile pickup and delivery across remote areas of Maharashtra.
Table of Contents
1. [Project Overview](#1-project-overview)
2. [Firebase Setup & Architecture](#2-firebase-setup--architecture)
3. [Authentication & Role-Based Access (RBAC)](#3-authentication--role-based-access-rbac)
4. [Firestore Database Schema](#4-firestore-database-schema)
5. [Firebase Security Rules](#5-firebase-security-rules)
6. [Cloud Functions & REST APIs](#6-cloud-functions--rest-apis)
7. [Environment Variables](#7-environment-variables)
8. [Local Development Instructions](#8-local-development-instructions)
9. [Frontend Integration Guide](#9-frontend-integration-guide)
10. [Testing & Verification Guide](#10-testing--verification-guide)
11. [Deployment Instructions](#11-deployment-instructions)

1. Project Overview

Last Mile Connect tackles the critical transport gap in rural Maharashtra by matching rural cargo (agricultural produce, dairy cans, Paithani textiles, hardware machinery spares) with local transporters.

Core Modules
* Dynamic Pricing Engine:** Transparent quote based on distance (Haversine formula with rural terrain factor), package weight, vehicle capacity, express priority, and perishable handling.
* Smart Transporter Matching:** Spatial matching by Maharashtra districts/talukas, vehicle payload limits, availability, and driver rating.
* Delivery Status Pipeline:** Strict sequential progression:
  $$\text{REQUESTED} \longrightarrow \text{ACCEPTED} \longrightarrow \text{PICKUP\_PENDING} \longrightarrow \text{PICKED\_UP} \longrightarrow \text{IN\_TRANSIT} \longrightarrow \text{DELIVERED}$$
* Live GPS Telemetry: Continuous coordinate pinging and timestamped status history logs.
* Rating & Feedback: Two-way review system to build trust in rural transport corridors.

2. Firebase Setup & Architecture

The backend architecture leverages Google Cloud & Firebase managed services:

* Firebase Authentication: Secure email/password and phone verification without manual password storage.
* Cloud Firestore: NoSQL real-time document database with composite indexes and sub-second querying.
* Firebase Cloud Functions (Node.js/TypeScript): Serverless Express HTTPS REST API + Firestore event triggers.
* Firebase Storage: Secure bucket for Proof of Delivery (POD) photos and driving license documents.
* Firebase Hosting: Global CDN serving the optimized React + Tailwind frontend.

3. Authentication & Role-Based Access (RBAC)

Three distinct roles are enforced across client and server:

| Role | Permissions & Scope |
| :--- | :--- |
| Customer / Business Owner | Create delivery requests, calculate fare quotes, select transporters, track live shipments, cancel pending orders, rate completed deliveries. |
| Transporter / Delivery Partner | Register commercial vehicles, set service coverage districts & talukas, toggle availability (Online/Offline), view available jobs, accept requests, advance status pipeline, broadcast live GPS. |
| Admin | KYC verification of transporters, platform-wide metrics & revenue audit, manage vehicles, resolve dispute escalations. |

 4. Firestore Database Schema

The database consists of 9 core collections:

 1. `users`
* `uid` (string, document ID)
* `name` (string)
* `email` (string)
* `phone` (string)
* `role` (`'customer'` \| `'transporter'` \| `'admin'`)
* `villageOrCity` (string)
* `taluka` (string)
* `district` (string, e.g. `'Pune'`, `'Satara'`, `'Solapur'`)
* `state` (`'Maharashtra'`)
* `profileInfo` (string)
* `createdAt` (Timestamp)
* `updatedAt` (Timestamp)

2. `customerProfiles`
* `userId` (string)
* `businessName` (string)
* `businessType` (string)
* `totalOrdersPlaced` (number)

3. `transporterProfiles`
* `userId` (string)
* `isAvailable` (boolean)
* `isVerified` (boolean)
* `drivingLicenseNumber` (string)
* `serviceDistricts` (array of strings)
* `serviceTalukas` (array of strings)
* `ratingAverage` (number)
* `totalRatingsCount` (number)
* `completedDeliveriesCount` (number)

4. `vehicles`
* `vehicleId` (string)
* `transporterId` (string)
* `vehicleType` (`'THREE_WHEELER_CARGO'` \| `'TATA_ACE_PICKUP'` \| `'BOLERO_MAXITRUCK'` \| `'TRACTOR_TROLLEY'` \| `'HEAVY_TRUCK'`)
* `model` (string)
* `registrationNumber` (string, e.g. `MH-12-RN-4821`)
* `capacityKg` (number)
* `fuelType` (string)
* `isActive` (boolean)

5. `deliveryRequests`
* `requestId` (string, e.g. `LMC-2026-8941`)
* `customerId` (string)
* `transporterId` (string \| null)
* `pickupLocation` (Location object: villageOrCity, taluka, district, addressLine, latitude, longitude, contact)
* `deliveryLocation` (Location object: villageOrCity, taluka, district, addressLine, latitude, longitude, contact)
* `packageDetails` (title, description, category, weightKg, isPerishable, isFragile)
* `pricingBreakdown` (distanceKm, baseFare, distanceCharge, weightCharge, GST, totalEstimatedPrice)
* `estimatedPrice` (number)
* `finalPrice` (number)
* `status` (`'REQUESTED'` \| `'ACCEPTED'` \| `'PICKUP_PENDING'` \| `'PICKED_UP'` \| `'IN_TRANSIT'` \| `'DELIVERED'` \| `'CANCELLED'`)
* `currentTransporterLocation` (latitude, longitude, speedKmh, updatedAt)
* `createdAt` (Timestamp)
* `updatedAt` (Timestamp)

6. `deliveryStatusHistory`
* `deliveryRequestId` (string)
* `status` (string)
* `notes` (string)
* `updatedBy` (string)
* `timestamp` (Timestamp)

7. `locations`
* `deliveryRequestId` (string, document ID)
* `transporterId` (string)
* `latitude` (number)
* `longitude` (number)
* `speedKmh` (number)
* `updatedAt` (Timestamp)

8. `ratings`
* `deliveryRequestId` (string)
* `customerId` (string)
* `transporterId` (string)
* `rating` (number 1-5)
* `reviewText` (string)
* `criteriaRatings` (punctuality, careOfGoods, politeness)
* `createdAt` (Timestamp)

9. `notifications`
* `recipientId` (string)
* `type` (string)
* `title` (string)
* `message` (string)
* `deliveryRequestId` (string)
* `read` (boolean)
* `createdAt` (Timestamp)

 5. Firebase Security Rules

Configured in `firestore.rules`:
* Role elevation prevention: users cannot change their own `role` field.
* Data isolation: Customers only access their own shipments; transporters access assigned shipments and open `REQUESTED` opportunities in their service area.
* Lifecycle validation: Transporters can only transition through permitted adjacent steps.
* Admin controls: Only admin role can approve/verify transporter accounts or delete records.

6. Cloud Functions & REST APIs

Implemented in `functions/src/`:
* `POST /auth/register` - Create user profile in Firestore after Firebase Auth
* `GET /auth/profile` - Fetch current user & role details
* `POST /deliveries/quote` - Calculate accurate rural transport quotes
* `POST /deliveries/match-transporters` - Find available nearby vehicles in Maharashtra
* `POST /deliveries` - Create delivery request
* `GET /deliveries/my` - Fetch customer's delivery history
* `GET /deliveries/:id` - Fetch delivery details with status history and tracking
* `POST /deliveries/:id/cancel` - Cancel pending order
* `POST /deliveries/:id/rate` - Submit rating & review
* `POST /transporters/vehicle` - Add or update transporter vehicle
* `GET /transporters/available-requests` - Open requests pool
* `POST /transporters/requests/:id/accept` - Transporter accepts delivery
* `POST /transporters/requests/:id/status` - Advance pipeline status
* `POST /transporters/requests/:id/location` - Broadcast live GPS telemetry
* `GET /admin/stats` - Platform KPIs, active shipments, GMV
* `POST /admin/transporters/:id/verify` - Approve/suspend transporter

7. Environment Variables

Create `.env` based on `.env.example`:

env
VITE_FIREBASE_API_KEY="AIzaSyYourApiKeyHere"
VITE_FIREBASE_AUTH_DOMAIN="lastmile-connect.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="lastmile-connect"
VITE_FIREBASE_STORAGE_BUCKET="lastmile-connect.appspot.com"
VITE_FIREBASE_MESSAGING_SENDER_ID="123456789012"
VITE_FIREBASE_APP_ID="1:123456789012:web:abcdef123456"
VITE_FIREBASE_FUNCTIONS_URL="https://asia-south1-lastmile-connect.cloudfunctions.net/api"


8. Local Development Instructions

bash
1. Install frontend dependencies
npm install

2. Install Cloud Functions dependencies
cd functions && npm install && cd ..

3. Start local development server
npm run dev


9. Frontend Integration Guide

The frontend connects via `src/services/firebase.ts` and `src/services/store.ts`. When `VITE_FIREBASE_API_KEY` is present, it directly attaches to your Firebase Cloud Firestore and Authentication project. If no keys are provided yet, it runs in an offline-ready reactive store with pre-seeded Maharashtra rural scenarios.

10. Testing & Verification Guide

1. Customer Flow: Switch to Customer role -> Select Pune to Satara route -> Input 500kg grapes -> View price breakdown -> Book delivery.
2. Transporter Flow: Switch to Transporter role -> View "Available Jobs" -> Click "Accept Job" -> Advance status `Arriving at Farm -> Loaded -> In Transit -> Delivered` -> Broadcast GPS ping.
3. Tracking Flow: Click "Live Track" on any shipment to view the animated route and telemetry.
4. Admin Flow: Switch to Admin role -> Review platform GMV, active shipments -> Click "Approve & Verify" on transporter KYC.

11. Deployment Instructions

bash
1. Build React frontend
npm run build

2. Build Cloud Functions
npm --prefix functions run build

3. Deploy all Firebase resources
firebase deploy


🚚 LAST MILE CONNECT – Smart Rural Logistics Platform

Connecting Rural Businesses. Simplifying Deliveries. Empowering Opportunities.

📌 About the Project

Last Mile Connect is a modern web-based rural logistics platform designed to bridge the gap between rural entrepreneurs and local transport providers.

The platform focuses on solving transportation and delivery challenges faced by rural businesses, particularly in remote areas of Maharashtra. It provides a convenient way for entrepreneurs to connect with nearby transport providers, arrange product pickups, and manage deliveries efficiently.

The main vision is to make rural transportation more accessible, affordable, and organized through technology.

✨ Key Features

- 🚚 Transport Provider Connection – Connect rural entrepreneurs with nearby local transport providers.
- 📦 Delivery Booking – Create delivery requests with pickup and destination details.
- 📍 Location Selection – Select pickup and delivery locations.
- 🚛 Vehicle Selection – Choose a suitable vehicle according to product and delivery requirements.
- 💰 Cost Estimation – Get an estimated delivery cost.
- 🤝 Provider Matching – Help transport providers find suitable delivery requests.
- 📊 Delivery Management – Manage bookings and delivery information.
- 🗺️ GPS Tracking – Support delivery tracking and location updates.
- 🔄 Delivery Status – Follow the progress of delivery requests.
- 🌐 Multi-language Support – Make the platform more accessible to users from different language backgrounds.
- 👤 User Authentication – Provide a user login experience.
- 📱 Responsive Interface – Access the platform through different screen sizes.

🛠️ Technologies & Development

- Google AI Studio – AI-assisted application development
- HTML – Webpage structure
- CSS – Styling and responsive interface
- JavaScript – Interactive functionality
- Backend Services – Application logic and data management
- Database – Storing application information
- AI-assisted Development – Supporting application design and implementation

Note: The technologies listed should be adjusted to match the actual implementation.

🎯 Project Objectives

- Simplify last-mile delivery and pickup services in rural areas.
- Connect rural entrepreneurs with local transportation providers.
- Reduce transportation difficulties and improve accessibility.
- Support small businesses and rural entrepreneurship.
- Provide a convenient digital platform for delivery management.
- Explore how technology can solve real-world logistics challenges.

🚀 Future Enhancements

- AI-based smart transport recommendations.
- Advanced real-time GPS tracking.
- Online payment integration.
- Automated delivery cost calculation.
- Driver and vehicle verification.
- Improved route optimization.
- Delivery history and analytics.
- Expansion to more rural regions across India.

💡 What Makes LAST MILE CONNECT Special?

Last Mile Connect focuses on a real-world problem that often gets overlooked – transportation difficulties in rural communities.

By bringing rural entrepreneurs and local transport providers onto one digital platform, the project aims to create better connections, improve delivery accessibility, and support local business growth.

It is more than just a delivery platform; it represents an effort to connect rural opportunities with digital innovation.

👩‍💻 Developed By

Shagun Giri

Computer Engineering Student

⭐ Conclusion

Last Mile Connect represents a step towards smarter and more connected rural logistics.

Through technology and innovation, the platform aims to make transportation easier for rural entrepreneurs while creating better opportunities for local transport providers.

Bridging the Last Mile, Connecting Every Opportunity! 🚚🌍
