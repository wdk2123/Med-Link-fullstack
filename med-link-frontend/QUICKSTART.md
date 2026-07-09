# Med-Link Frontend - Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- A terminal/command prompt

### Step 1: Install Dependencies
```bash
cd /vercel/share/v0-project
pnpm install
```

### Step 2: Configure Environment
```bash
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

### Step 3: Start Development Server
```bash
pnpm dev
```

### Step 4: Open in Browser
```
http://localhost:3000
```

---

## 🧪 Test the Application

### Patient Flow (5 minutes)
1. Click "Register here"
2. Enter:
   - **Username**: `patient1`
   - **Password**: `password123`
   - **Account Type**: `Patient/User`
3. Click "Register"
4. Login with your credentials
5. Try:
   - Search for a medicine
   - View medicine details
   - Click "Reserve Now" to make a reservation
6. Verify reservation code appears

### Pharmacist Flow (5 minutes)
1. Register as:
   - **Username**: `pharmacist1`
   - **Account Type**: `Pharmacist`
2. Login
3. Go to "My Pharmacy" tab
4. Enter pharmacy details:
   - **Name**: `Addis Healing Pharmacy`
   - **License**: `ETH-PH-9988`
   - **Location**: `Bole`
5. Click "Register Pharmacy"
6. Go to "Add Medicine" tab
7. Add a medicine:
   - **Name**: `Amoxicillin`
   - **Price**: `150`
   - **Quantity**: `50`
   - **Expiry**: `2025-12-31`
8. View in "My Medicines" tab

### Admin Flow (5 minutes)
1. Register as:
   - **Username**: `admin1`
   - **Account Type**: `Admin`
2. Login
3. See pending pharmacies
4. Click "Verify" on any pharmacy
5. See statistics update

---

## 📁 Project Structure

```
Components:
├── Auth Pages: Login, Register
├── Patient: Medicine search, reservation
├── Pharmacist: Medicine mgmt, pharmacy registration
└── Admin: Pharmacy verification

Features:
├── Authentication (JWT-based)
├── Role-based Access Control
├── Form Validation
├── Error Handling
└── Responsive Design
```

---

## 🔑 Key Features

✅ **Complete Authentication System**
- Register with role selection
- Secure JWT login
- Auto-session management

✅ **Patient Features**
- Search medicines
- View pharmacy info
- Make reservations
- Get confirmation codes

✅ **Pharmacist Features**
- Register pharmacy
- Manage medicines (CRUD)
- View reservations
- Track verification status

✅ **Admin Features**
- Review pharmacies
- One-click verification
- View statistics

✅ **Professional Design**
- Healthcare-inspired colors
- Responsive layouts
- Accessible components

---

## 🛠️ Development

### Commands
```bash
# Development server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Lint code
pnpm lint
```

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Testing URLs
```
Home/Login:        http://localhost:3000
Register:          http://localhost:3000/register
Patient Dashboard: http://localhost:3000/patient
Pharmacist:        http://localhost:3000/pharmacist
Admin:             http://localhost:3000/admin
```

---

## 📝 Default Test Accounts

> **Note**: These are examples. Create your own during registration.

| Role | Username | Password | Dashboard |
|------|----------|----------|-----------|
| Patient | patient1 | password123 | `/patient` |
| Pharmacist | pharmacist1 | password123 | `/pharmacist` |
| Admin | admin1 | password123 | `/admin` |

---

## 🎨 Customization

### Change Theme Colors
Edit `app/globals.css`:
```css
:root {
  --primary: oklch(0.52 0.155 142.5);  /* Green */
  --accent: oklch(0.78 0.161 55);      /* Yellow */
}
```

### Add New Fields
1. Update API client in `lib/api.ts`
2. Add form fields in components
3. Handle in API response

### Customize Layout
- Edit header/footer in dashboard components
- Modify spacing in `app/globals.css`
- Adjust breakpoints for responsive design

---

## 🐛 Troubleshooting

### API Connection Error
```
Problem: "Cannot reach API"
Solution: 
- Check NEXT_PUBLIC_API_URL in .env.local
- Ensure backend running on :5000
- Check CORS configuration
```

### Login Not Working
```
Problem: "Login failed"
Solution:
- Verify credentials
- Check backend is running
- Check console for error messages
```

### Page Blank/Not Loading
```
Problem: "Page shows nothing"
Solution:
- Clear browser cache
- Delete .next folder
- Run pnpm install again
- Restart dev server
```

### Session Lost on Refresh
```
Problem: "Logged out after refresh"
Solution:
- Check localStorage is enabled
- Ensure token is being saved
- Check browser privacy settings
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete user guide |
| `IMPLEMENTATION.md` | Technical details |
| `PROJECT_SUMMARY.md` | Project overview |
| `COMPONENTS.md` | Component reference |
| `QUICKSTART.md` | This file |

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
vercel deploy
```

### Deploy to Other Platforms
```bash
# Build
pnpm build

# Run
pnpm start
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

---

## ✨ Features Showcase

### Patient Dashboard
- 🔍 Real-time medicine search
- 💊 Detailed medicine cards
- 🏥 Pharmacy information
- 📝 Easy reservations
- ✅ Confirmation codes

### Pharmacist Dashboard
- 📋 Tabbed interface
- ➕ Add medicines
- ✏️ Edit medicines
- 🗑️ Delete medicines
- 📦 Manage inventory
- 📞 View reservations

### Admin Dashboard
- 📊 Statistics dashboard
- ✅ Verify pharmacies
- 📋 Review details
- 🔐 Secure management

---

## 🎯 Next Steps

1. **Explore the Code**
   - Check `components/` for UI
   - See `lib/api.ts` for API integration
   - Review `lib/auth-store.ts` for state

2. **Understand the Flow**
   - Login → Auth store → Redirect to dashboard
   - Search → API call → Display results
   - Reserve → Decrement stock → Get code

3. **Customize for Your Needs**
   - Update branding
   - Add more medicines fields
   - Extend functionality

4. **Connect Your Backend**
   - Update `NEXT_PUBLIC_API_URL`
   - Test with real data
   - Deploy together

---

## 🤝 Need Help?

### Check Docs
- See `README.md` for feature details
- See `IMPLEMENTATION.md` for technical info
- See `COMPONENTS.md` for component usage

### Browser Console
- Open DevTools (F12)
- Check Console tab for errors
- Check Network tab for API issues

### Backend Errors
- Check backend console
- Verify API endpoints
- Check CORS configuration

---

## 📞 Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Zustand Docs**: https://github.com/pmndrs/zustand

---

## ✅ Checklist: Getting Started

- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`pnpm install`)
- [ ] `.env.local` configured
- [ ] Backend API running on :5000
- [ ] Dev server started (`pnpm dev`)
- [ ] Accessible at `http://localhost:3000`
- [ ] Able to register an account
- [ ] Able to login
- [ ] Able to access dashboard

---

## 🎉 You're All Set!

Med-Link is ready to use. Explore the dashboards, test the features, and connect with your backend API.

**Happy coding! 🚀**
