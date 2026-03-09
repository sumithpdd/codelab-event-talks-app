# TechDay 2026 - Event Schedule Website

A modern, single-page application for a 1-day technical conference. This project features a dynamic schedule generator, a clean "Dark Tech" aesthetic, and real-time category-based filtering.

## 🚀 Features

- **Automated Scheduling:** Backend logic calculates precise 1-hour talk slots with 10-minute transitions, starting at 10:00 AM.
- **Strategic Breaks:** Includes a dedicated 1-hour lunch break automatically placed after the first three sessions.
- **Real-time Search:** Instantly filter talks by category keywords (e.g., "AI", "Cloud", "Frontend") using a debounced search bar.
- **Responsive Design:** A mobile-first, dark-themed UI built with modern CSS Grid and Flexbox.
- **RESTful API:** A Node.js/Express endpoint serves the schedule data dynamically.

## 🛠️ Technical Stack

- **Backend:** Node.js, Express
- **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3 (Vanilla CSS)
- **Fonts:** Inter (via Google Fonts)

## 📋 Project Structure

```text
├── public/
│   ├── index.html    # Main application structure
│   ├── style.css     # Modern dark theme styling
│   └── script.js     # Frontend logic and API fetching
├── server.js         # Express server & schedule calculation logic
├── package.json      # Project dependencies and metadata
└── README.md         # Project documentation
```

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (comes with Node.js)

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Access the website
Open your web browser and go to:
[http://localhost:3000](http://localhost:3000)

## 🧪 Testing the Application

1.  **Verify Timings:** Confirm the first talk starts exactly at **10:00**. Each subsequent talk should start 10 minutes after the previous one ends (e.g., 11:10, 12:20).
2.  **Check Lunch Break:** Ensure the lunch break appears after the 3rd talk (starting at 13:20 and ending at 14:20).
3.  **Search Functionality:** Type "AI" or "TypeScript" into the search bar. The list should filter immediately to show only relevant talks.
4.  **Responsive Check:** Use Browser Developer Tools (F12) to toggle device emulation and verify the layout works on mobile screens.

---
Built for TechDay 2026.
