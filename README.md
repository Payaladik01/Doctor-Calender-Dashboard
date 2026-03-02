# Doctor Calendar Dashboard

A modern, responsive calendar dashboard for managing doctor appointments built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **Calendar View**: Visual time-slot based calendar from 8 AM to 8 PM
- **Appointment Management**: Display patient information, appointment types, and status
- **Date Navigation**: Navigate between dates with previous/next/today controls
- **Filtering System**: Filter appointments by type and status
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Status Indicators**: Visual indicators for confirmed, pending, completed, and cancelled appointments

## Appointment Types

- **Consultation**: Initial patient consultations (Blue)
- **Follow-up**: Follow-up appointments (Green)
- **Check-up**: Regular check-ups (Purple)
- **Emergency**: Emergency appointments (Red)

## Status Types

- **Confirmed**: ✓ Confirmed appointments
- **Pending**: ⏳ Pending confirmation
- **Completed**: ✅ Completed appointments
- **Cancelled**: ❌ Cancelled appointments

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This creates an optimized static build in the `out` directory.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page component
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Dashboard.tsx      # Main dashboard container
│   ├── Header.tsx         # Header with navigation and stats
│   ├── Sidebar.tsx        # Sidebar with filters
│   ├── Calendar.tsx       # Calendar grid
│   ├── AppointmentCard.tsx # Individual appointment display
│   ├── FilterControls.tsx # Filter UI controls
│   └── DateNavigation.tsx # Date navigation controls
├── types/                 # TypeScript type definitions
├── data/                  # Mock data
├── utils/                 # Utility functions
│   ├── dateHelpers.ts     # Date manipulation
│   └── filterHelpers.ts   # Filtering logic
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Static Export**: Deployable as static site

## Responsive Breakpoints

- **Mobile**: < 640px - Single column layout
- **Tablet**: 640px - 1024px - Adjusted sidebar and calendar
- **Desktop**: > 1024px - Full layout with sidebar

## Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast colors
- Screen reader compatibility
- Focus management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for demonstration purposes.