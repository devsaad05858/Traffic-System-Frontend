# Traffic System Frontend

Welcome to the Traffic System Frontend! This is where the magic happens - a beautiful, interactive dashboard that brings traffic data to life. Whether you're a traffic analyst, city planner, or just curious about traffic patterns, this interface makes it easy to understand complex traffic data.

## 🎨 What You'll Find Here

Our frontend offers:
- Interactive traffic visualizations
- Real-time data updates
- Country-wise traffic analysis
- Vehicle type distribution charts
- User-friendly dashboard
- Responsive design for all devices

## 🛠️ Tech Stack

We've built this interface using modern web technologies:
- **React** - For a fast and responsive UI
- **TypeScript** - For type-safe and maintainable code
- **Chart.js** - For beautiful data visualizations
- **Tailwind CSS** - For modern, responsive styling
- **Axios** - For smooth API communication

## 📋 Prerequisites

Before diving in, make sure you have:
- Node.js (v14 or higher) installed
- npm or yarn package manager
- Basic understanding of React
- The backend server running (check the backend README)

## 🚀 Getting Started

### 1. Clone and Setup
```bash
# Clone the repository
git clone <repository-url>
cd traffic-system-frontend

# Install all dependencies
npm install
```

### 2. Environment Setup
Copy the example environment file and configure it:
```bash
cp .env.example .env
```

Then edit the `.env` file with your settings:
```env
VITE_API_BASE_URL=http://localhost:4000/api
```

### 3. Start the Development Server
```bash
# Start in development mode
npm run dev
```

This will open your browser to `http://localhost:5173` automatically.

## 📊 Dashboard Features

### Traffic Overview
- View real-time traffic statistics
- Compare traffic patterns across countries


### Vehicle Analysis
- See distribution of different vehicle types

## 🎯 User Guide

### Navigation
1. **Dashboard** - Your main view with all key metrics
2. **Country Analysis** - Detailed country-wise traffic data
3. **Vehicle Distribution** - Breakdown of vehicle types