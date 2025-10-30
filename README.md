 Earthquake Visualizer

 User Persona
Casey, a geography student, wants to visualize recent earthquake activity around the world to understand seismic patterns.

---

 Project Overview
This application fetches real-time earthquake data from the **USGS Earthquake API** and displays it on an interactive world map using React-Leaflet.

---

Technology Stack
- Framework: React (Vite)
- Map Library: React-Leaflet + Leaflet
- Styling: Plain CSS
- API: USGS Earthquake GeoJSON feed



 Features
- Real-time earthquake data (last 24 hrs)
- Interactive map with zoom/pan
- Popups with magnitude, location, and timestamp
- Responsive layout (desktop + mobile)
- Graceful error handling and loading states

---

 Running the Project Locally
```bash
git clone https://github.com/<your-username>/earthquake-visualizer.git
cd earthquake-visualizer
npm install
npm run dev
