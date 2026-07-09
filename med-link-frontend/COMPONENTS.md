# Med-Link Components Reference

## Component Directory

### Authentication Components

#### `components/auth/login.tsx`
**Purpose**: User login interface

**Features**:
- Username and password input fields
- Error message display
- Loading state during login
- Link to registration page
- Role-based post-login routing
- Gradient background
- Professional card layout

**Props**: None (uses hooks)

**Dependencies**:
- `@/lib/api` - authAPI
- `@/lib/auth-store` - useAuth
- Lucide: `AlertCircle`
- UI Components: `Button`, `Input`, `Card`

**State Management**:
- `username` - Username input
- `password` - Password input
- `error` - Error message
- `loading` - Loading state

---

#### `components/auth/register.tsx`
**Purpose**: New user registration interface

**Features**:
- Username, password, and role selection
- Role dropdown (Patient, Pharmacist, Admin)
- Success/error messaging
- Automatic redirect to login
- Form validation
- Professional card layout

**Props**: None (uses hooks)

**Dependencies**:
- `@/lib/api` - authAPI
- Lucide: `AlertCircle`, `CheckCircle`
- UI Components: `Button`, `Input`, `Card`

**State Management**:
- `username` - Username input
- `password` - Password input
- `role` - Selected role
- `error` - Error message
- `success` - Success message
- `loading` - Loading state

---

### Patient Components

#### `components/patient/patient-dashboard.tsx`
**Purpose**: Main patient/user dashboard for searching and reserving medicines

**Features**:
- Medicine search functionality
- Medicine grid display (responsive 1/2/3 columns)
- Medicine details cards (price, stock, expiry, pharmacy info)
- Reservation button with loading state
- Success/error notifications
- User session info
- Logout functionality

**Props**: None (uses hooks)

**Interfaces**:
```typescript
interface Medicine {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  expiryDate: string;
  pharmacy?: {
    pharmacyName: string;
    location: string;
  };
}
```

**Dependencies**:
- `@/lib/api` - medicineAPI, reservationAPI
- `@/lib/auth-store` - useAuth
- Lucide: `Search`, `LogOut`, `ShoppingCart`, `Check`, `AlertCircle`
- UI Components: `Button`, `Input`, `Card`

**State Management**:
- `medicines` - List of medicines
- `searchTerm` - Search input
- `loading` - Data loading state
- `reserving` - Currently reserving medicine ID
- `error` - Error message
- `success` - Success message

**Key Methods**:
- `loadMedicines()` - Fetch medicines from API
- `handleSearch()` - Execute search
- `handleReserve()` - Make reservation

---

### Pharmacist Components

#### `components/pharmacist/pharmacist-dashboard.tsx`
**Purpose**: Pharmacist management dashboard with tabbed interface

**Features**:
- Tab navigation (Medicines, Reservations, Add Medicine, Pharmacy)
- Medicine management (view, edit, delete)
- Reservation viewing with patient details
- Add medicine form
- Pharmacy registration form
- User session info
- Logout functionality

**Props**: None (uses hooks)

**Interfaces**:
```typescript
interface Medicine {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  expiryDate: string;
}

interface Reservation {
  _id: string;
  patientName: string;
  patientPhone: string;
  medicineId: string;
  reservationCode: string;
  medicine?: { name: string };
}
```

**Dependencies**:
- `@/lib/api` - medicineAPI, reservationAPI, pharmacyAPI
- `@/lib/auth-store` - useAuth
- Lucide: `Plus`, `LogOut`, `AlertCircle`, `Check`, `Edit2`, `Trash2`
- UI Components: `Button`, `Input`, `Card`

**State Management**:
- `tab` - Active tab
- `medicines` - List of medicines
- `reservations` - List of reservations
- `loading` - Data loading state
- `error` - Error message
- `success` - Success message
- Form states for medicine/pharmacy additions

**Key Methods**:
- `loadData()` - Load medicines and reservations
- `handleAddMedicine()` - Submit new medicine
- `handleDeleteMedicine()` - Delete medicine
- `handleAddPharmacy()` - Register pharmacy

---

### Admin Components

#### `components/admin/admin-dashboard.tsx`
**Purpose**: Admin pharmacy verification and management

**Features**:
- Statistics cards (pending/verified counts)
- List of unverified pharmacies
- One-click verification
- Pharmacy details display
- Status badges
- Success/error notifications
- User session info
- Logout functionality

**Props**: None (uses hooks)

**Interfaces**:
```typescript
interface Pharmacy {
  _id: string;
  pharmacyName: string;
  licenseNumber: string;
  location: string;
  isVerified: boolean;
}
```

**Dependencies**:
- `@/lib/api` - adminAPI
- `@/lib/auth-store` - useAuth
- Lucide: `LogOut`, `AlertCircle`, `Check`, `CheckCircle`
- UI Components: `Button`, `Card`

**State Management**:
- `pharmacies` - List of pharmacies
- `loading` - Data loading state
- `error` - Error message
- `success` - Success message
- `verifying` - Currently verifying pharmacy ID

**Key Methods**:
- `loadPharmacies()` - Fetch unverified pharmacies
- `handleVerify()` - Verify a pharmacy

---

## UI Components

### `components/ui/button.tsx`
**Purpose**: Reusable button component

**Props**:
- `variant` - visual style (default, outline, ghost, etc.)
- `size` - button size (sm, md, lg)
- `disabled` - disabled state
- Children and standard HTML button props

**Features**:
- Multiple variants
- Loading state support
- Size options
- Accessible keyboard interaction

---

### `components/ui/input.tsx`
**Purpose**: Reusable input component

**Props**:
- `type` - input type (text, password, email, number, etc.)
- `placeholder` - placeholder text
- `disabled` - disabled state
- Standard HTML input props

**Features**:
- Tailwind styling
- Focus states
- Disabled states
- Full width responsive

---

### `components/ui/card.tsx`
**Purpose**: Container component for content grouping

**Subcomponents**:
- `Card` - Main container
- `CardHeader` - Header section
- `CardTitle` - Title inside header
- `CardDescription` - Description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

**Features**:
- Shadow and border styling
- Padding and spacing
- Semantic structure

---

## Page Components

### `app/page.tsx`
**Purpose**: Home page with login or redirect

**Features**:
- Auto-loads auth state
- Redirects authenticated users
- Renders Login component for new users

**Dependencies**:
- `@/components/auth/login`
- `@/lib/auth-store`

---

### `app/register/page.tsx`
**Purpose**: Registration page wrapper

**Features**:
- Renders Register component
- Sets metadata

---

### `app/patient/page.tsx`
**Purpose**: Patient dashboard page with protection

**Features**:
- Auth check on mount
- Role verification (must be 'user')
- Redirects to login if unauthorized
- Renders PatientDashboard component

---

### `app/pharmacist/page.tsx`
**Purpose**: Pharmacist dashboard page with protection

**Features**:
- Auth check on mount
- Role verification (must be 'pharmacist')
- Redirects to login if unauthorized
- Renders PharmacistDashboard component

---

### `app/admin/page.tsx`
**Purpose**: Admin dashboard page with protection

**Features**:
- Auth check on mount
- Role verification (must be 'admin')
- Redirects to login if unauthorized
- Renders AdminDashboard component

---

## Component Hierarchy

```
Home (app/page.tsx)
├── Login (components/auth/login.tsx)
│   ├── Card
│   ├── Input
│   ├── Button
│   └── AlertCircle
├── Register (components/auth/register.tsx)
│   ├── Card
│   ├── Input
│   ├── Button
│   ├── AlertCircle
│   └── CheckCircle

Patient Dashboard (app/patient/page.tsx)
└── PatientDashboard (components/patient/patient-dashboard.tsx)
    ├── Button (Logout)
    ├── Input (Search)
    ├── Card (Medicine cards)
    ├── Button (Reserve)
    ├── Search, LogOut, ShoppingCart Icons
    ├── Check, AlertCircle Icons
    └── Responsive Grid Layout

Pharmacist Dashboard (app/pharmacist/page.tsx)
└── PharmacistDashboard (components/pharmacist/pharmacist-dashboard.tsx)
    ├── Tab Navigation
    ├── Medicines Tab
    │   ├── Card (Medicine cards)
    │   ├── Button (Edit, Delete)
    │   └── Plus, Trash2, Edit2 Icons
    ├── Reservations Tab
    │   └── Card (Reservation cards)
    ├── Add Medicine Tab
    │   ├── Card
    │   ├── Input (Name, Price, Qty, Date)
    │   └── Button
    └── My Pharmacy Tab
        ├── Card
        ├── Input (Name, License, Location)
        └── Button

Admin Dashboard (app/admin/page.tsx)
└── AdminDashboard (components/admin/admin-dashboard.tsx)
    ├── Card (Statistics)
    ├── Card (Pharmacy items)
    ├── Button (Verify)
    ├── LogOut, CheckCircle Icons
    └── Status Badges
```

---

## Component Patterns

### Dashboard Pattern
All dashboard components follow this pattern:
1. **Header** - Logo, title, user info, logout
2. **Navigation** - Tabs or navigation menu
3. **Content** - Main dashboard content
4. **Messages** - Error/success notifications

### Card Pattern
Used throughout for content grouping:
```tsx
<Card>
  <div>Content here</div>
</Card>
```

### Form Pattern
Standardized form handling:
```tsx
const [field, setField] = useState('');
const [loading, setLoading] = useState(false);
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    // API call
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

### Loading Pattern
Loading states in buttons:
```tsx
<Button disabled={loading}>
  {loading ? 'Loading...' : 'Submit'}
</Button>
```

---

## Styling Classes

### Layout
- `min-h-screen` - Full height
- `flex items-center justify-center` - Centering
- `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` - Responsive grids
- `flex items-center justify-between` - Space between

### Colors (from Theme)
- `bg-primary` - Primary green
- `text-primary` - Primary text
- `bg-accent` - Accent yellow
- `bg-background` - Background color
- `text-foreground` - Main text

### Spacing
- `p-4` through `p-8` - Padding
- `m-4` through `m-8` - Margin
- `gap-4`, `gap-6` - Grid/flex gaps

### Effects
- `shadow-lg` - Large shadow
- `rounded-lg` - Rounded corners
- `opacity-60` - Transparency
- `hover:shadow-lg` - Hover effects

---

## Reusable Patterns

### Authentication Pattern
```tsx
const { setAuth } = useAuth();
// After successful login:
setAuth(token, username, role);
router.push(`/${role}`);
```

### API Call Pattern
```tsx
try {
  const response = await api.endpoint(params);
  setData(response.data);
} catch (err) {
  setError(err.response?.data?.message);
}
```

### Tab Navigation Pattern
```tsx
<button onClick={() => setTab('tab-name')}>
  Tab Name
</button>
{tab === 'tab-name' && <TabContent />}
```

---

## Component Testing Checklist

- [ ] Login flow (valid/invalid credentials)
- [ ] Registration flow (all roles)
- [ ] Patient search and reservation
- [ ] Pharmacist medicine management
- [ ] Admin pharmacy verification
- [ ] Error handling and messages
- [ ] Responsive layout (mobile/tablet/desktop)
- [ ] Authentication persistence

---

## Summary

**Total Components**: 15+
- **Page Components**: 5
- **Feature Components**: 5
- **UI Components**: 4
- **Supporting Components**: 1

All components are:
- ✅ TypeScript-enabled
- ✅ Responsive
- ✅ Accessible
- ✅ Error-handled
- ✅ Well-documented
