# Med-Link Frontend

A comprehensive React-based medicine finder and reservation system with role-based dashboards for patients, pharmacists, and administrators.

## Project Overview

Med-Link is a modern healthcare application that connects patients with pharmacies to find and reserve medicines. The frontend provides three distinct user interfaces based on roles:

- **Patient/User Dashboard**: Search and reserve medicines from nearby pharmacies
- **Pharmacist Dashboard**: Manage pharmacy details, add/edit medicines, and view reservations
- **Admin Dashboard**: Verify and manage pharmacy registrations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui with Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Data Fetching**: SWR (for future enhancement)
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Login page (home)
│   ├── globals.css         # Global styles and theme
│   ├── register/
│   │   └── page.tsx        # Registration page
│   ├── patient/
│   │   └── page.tsx        # Patient dashboard page
│   ├── pharmacist/
│   │   └── page.tsx        # Pharmacist dashboard page
│   └── admin/
│       └── page.tsx        # Admin dashboard page
├── components/
│   ├── auth/
│   │   ├── login.tsx       # Login form component
│   │   └── register.tsx    # Registration form component
│   ├── patient/
│   │   └── patient-dashboard.tsx  # Patient interface
│   ├── pharmacist/
│   │   └── pharmacist-dashboard.tsx  # Pharmacist interface
│   ├── admin/
│   │   └── admin-dashboard.tsx    # Admin interface
│   └── ui/
│       ├── button.tsx      # Button component
│       ├── input.tsx       # Input component
│       ├── card.tsx        # Card component
│
├── lib/
│   ├── api.ts              # API client and endpoints
│   ├── auth-store.ts       # Zustand auth state management
│   └── utils.ts            # Utility functions (cn)
└── public/
    └── icons/              # Application icons
```

## Features

### 1. Authentication
- User registration with role selection (Patient, Pharmacist, Admin)
- Secure login with JWT token storage
- Session persistence via localStorage

### 2. Patient Features
- Search medicines by name
- View medicine details (price, quantity, expiry date)
- See pharmacy information (name, location)
- Make medicine reservations
- Get unique reservation codes

### 3. Pharmacist Features
- Register pharmacy details (name, license number, location)
- Add new medicines with pricing and expiry dates
- Update medicine information
- Delete medicines from inventory
- View all received reservations with patient details
- Track pharmacy verification status

### 4. Admin Features
- View unverified pharmacy registrations
- Verify pharmacies with one-click approval
- Track verification status
- Dashboard with statistics (pending vs verified)

## Setup Instructions

### Prerequisites
- Node.js 18+
- pnpm or npm

### Installation

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment variables**
   
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:3000`

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes | `http://localhost:5000/api` | Backend API endpoint |

## Authentication Flow

1. User registers with username, password, and role
2. User logs in with credentials
3. JWT token is returned and stored in localStorage
4. Token is automatically attached to all protected API requests
5. User is redirected to appropriate dashboard based on role

## API Integration

The frontend communicates with the Med-Link backend API:

```
Base URL: http://localhost:5000/api

Authentication Endpoints:
  POST   /auth/register
  POST   /auth/login

Medicine Endpoints:
  GET    /medicines                # List all medicines
  GET    /medicines?search=query   # Search medicines
  POST   /medicines                # Add medicine (Pharmacist only)
  PUT    /medicines/:id            # Update medicine (Pharmacist only)
  DELETE /medicines/:id            # Delete medicine (Pharmacist only)

Reservation Endpoints:
  POST   /reservations             # Create reservation (Patient only)
  GET    /reservations             # View reservations (Pharmacist only)

Pharmacy Endpoints:
  POST   /pharmacies               # Register pharmacy (Pharmacist only)

Admin Endpoints:
  GET    /admin/pharmacies/unverified    # Get unverified pharmacies
  PUT    /admin/pharmacies/:id/verify    # Verify pharmacy
```

## Design System

### Color Palette
- **Primary (Green)**: `#2d9f6b` - Healthcare, trust, growth
- **Accent (Yellow)**: `#c9a960` - Highlights, actions
- **Background**: `#f8f9fa` - Clean, professional
- **Foreground**: `#1a1f2e` - Dark text

### Typography
- **Headings**: System default font, bold weights
- **Body**: System default font, 14-16px

### Components
- Rounded corners (0.625rem border-radius)
- Soft shadows for depth
- Card-based layout patterns
- Consistent spacing with Tailwind scale

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Client-side state management with Zustand
- Token-based auth caching
- Image optimization (future)
- Code splitting with Next.js App Router

## Future Enhancements

- [ ] SWR integration for better data caching
- [ ] Real-time updates with WebSockets
- [ ] Advanced search filters (price, distance, ratings)
- [ ] Medicine availability alerts
- [ ] Pharmacy ratings and reviews
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Mobile app with React Native

## Error Handling

The application provides user-friendly error messages:
- Network errors
- Authentication failures
- Invalid input validation
- API error responses

## Security Considerations

- JWT tokens stored in localStorage
- Sensitive endpoints require Bearer token
- Input validation on all forms
- Role-based access control

## Contributing

This is a v0-generated application. For modifications:
1. Maintain component structure
2. Keep API integration consistent
3. Update styles in globals.css
4. Test all role-based flows

## License

Created with v0 - Vercel's AI web development tool
