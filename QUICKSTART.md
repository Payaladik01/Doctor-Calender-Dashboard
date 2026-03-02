# Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

The static site will be generated in the `out` directory.

## ✨ Features

### Modern UI Design
- **Gradient backgrounds** with blue and purple tones
- **Card-based layout** with shadows and hover effects
- **Colorful statistics cards** with icons
- **Professional appointment cards** with type-specific icons and colors

### Appointment Types
- 👨‍⚕️ **Consultation** (Blue) - Initial patient consultations
- 🔄 **Follow-up** (Green) - Follow-up appointments
- 🩺 **Check-up** (Purple) - Regular check-ups
- 🚨 **Emergency** (Red) - Emergency appointments

### Status Indicators
- ✓ **Confirmed** - Solid border, full opacity
- ⏳ **Pending** - Dashed border, slightly transparent
- ✅ **Completed** - Reduced opacity
- ❌ **Cancelled** - Very transparent with strikethrough

### Interactive Features
- **Date Navigation** - Previous/Next/Today buttons
- **Filtering System** - Filter by appointment type and status
- **Statistics Dashboard** - Real-time appointment counts
- **Responsive Design** - Works on desktop, tablet, and mobile

## 📱 Responsive Breakpoints

- **Mobile**: < 640px - Stacked layout
- **Tablet**: 640px - 1024px - Adjusted sidebar
- **Desktop**: > 1024px - Full layout with sidebar

## 🎨 Color Scheme

- **Primary**: Blue (#3B82F6)
- **Success**: Green (#22C55E)
- **Warning**: Yellow (#EAB308)
- **Danger**: Red (#EF4444)
- **Info**: Purple (#A855F7)

## 📂 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Dashboard.tsx      # Main container
│   ├── Header.tsx         # Header with stats
│   ├── Sidebar.tsx        # Filters and legend
│   ├── Calendar.tsx       # Calendar grid
│   ├── AppointmentCard.tsx # Appointment display
│   ├── FilterControls.tsx # Filter UI
│   └── DateNavigation.tsx # Date controls
├── types/                 # TypeScript types
├── data/                  # Mock data
└── utils/                 # Helper functions
```

## 🔧 Customization

### Change Time Range
Edit `src/components/Dashboard.tsx`:
```typescript
<Calendar
  startHour={8}  // Change start hour
  endHour={20}   // Change end hour
/>
```

### Add More Appointments
Edit `src/data/mockAppointments.ts` to add more mock data.

### Modify Colors
Edit `tailwind.config.js` to customize the color palette.

## 📝 Notes

- The dashboard is set to March 1, 2026 by default (matching the current system date)
- All data is static mock data - no backend required
- The app is fully static and can be deployed to any static hosting service

## 🌐 Deployment

The app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Just run `npm run build` and deploy the `out` directory.

## 💡 Tips

1. Use the filters to focus on specific appointment types or statuses
2. Navigate between dates to see different schedules
3. The "Today" button quickly returns to the current date
4. Hover over appointment cards for subtle animations
5. All interactive elements support keyboard navigation