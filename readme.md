# 🌤 Weather & Daily Devotional App

A simple web application that displays:

1. 🚨 Weather Emergency Alerts  
2. 🌤 Weather Forecast for the day  
3. 📖 Daily Bible Verse  

The app is powered by **Google Firebase** (Hosting + Cloud Functions) and uses free APIs:

- **Weather**: [National Weather Service API](https://www.weather.gov/documentation/services-web-api)  
- **Bible Verse**: [Bible API](https://bible-api.com/)  
- **Geocoding (for dynamic location)**: [OpenStreetMap Nominatim API](https://nominatim.org/)

---

## 🏗 Project Architecture
Browser (User)
↓
Firebase Hosting (HTML + CSS + JS)
↓
Cloud Function: getDashboardData
↓
Fetches:

- Geocoding: city/ZIP → lat/lon

- Forecast: NWS forecast for location

- Alerts: NWS active alerts for location

- Bible Verse: random daily verse
  ↓
Returns JSON
↓
Browser JS renders dashboard:

- Location

- Alerts

- Forecast

- Bible Verse


- **Frontend**: `public/index.html`, `public/style.css`  
- **Backend**: `functions/index.js` (Firebase Cloud Function)  
- **Hosting**: Firebase Hosting  
- **APIs**: NWS (weather/alerts), Bible API (verse), OpenStreetMap (geocoding)

---

## 💻Prerequisites

- Node.js (v18+ recommended)  
- npm (comes with Node.js)  
- Firebase CLI

 
Install Firebase CLI globally:

```bash
npm install -g firebase-tools

⚡ Installation & Setup

1. Clone the Repository: 

git clone https://github.com/YOUR_USERNAME/weather-devotional-app.git
cd weather-devotional-app

2. Login to Firebase
-code: firebase login

3. Initialize Firebase Project (only first time if needed)
-code: firebase init

Select: Functions + Hosting
Use existing project or create a new Firebase project

Language: JavaScript
ESLint: No
Install dependencies: Yes

4. Install Node Dependencies
cd functions
npm install
cd ..

5. Run Locally
Start Firebase emulators (local server for frontend + backend):
-code: firebase emulators:start

6. Open in browser:

http://localhost:5000

7. Deploy to Firebase Hosting

-code: firebase deploy

8. Your live site will be available at:
https://YOUR_PROJECT_ID.web.app


🌍 Using the App

Enter any US city or ZIP code

Click Search

The dashboard will display:

Current weather forecast

Active weather alerts

Daily Bible verse

🗂 Folder Structure
weather-devotional-app/
│
├── functions/               # Backend Cloud Functions
│   ├── index.js             # Main API function
│   ├── package.json         # Dependencies
│
├── public/                  # Frontend files
│   ├── index.html           # Main UI
│   ├── style.css            # Styles
│
├── firebase.json            # Firebase config
├── .firebaserc              # Firebase project alias
└── README.md
🔧 APIs Used

Weather & Alerts: National Weather Service (NWS)

Forecast endpoint: /gridpoints/{office}/{gridX},{gridY}/forecast

Alerts endpoint: /alerts/active?point={lat},{lon}

Bible Verse: Bible API (https://bible-api.com/
)

Geocoding: OpenStreetMap Nominatim (https://nominatim.org/
)


🎨 Styling

Clean, modern CSS design

Responsive input & button

Cards for alerts, forecast, and Bible verse

Highlighted headers and emphasis on important information


⚡ Notes

Ensure the Firebase project exists and is linked (firebase use --add)

The app only supports US locations (NWS API coverage)

For errors fetching data, check API limits and network access


📌 Future Improvements

Auto-detect user location (geolocation API)

Cache API results in Firestore

Option to switch temperature units (Fahrenheit / Celsius)

Add multiple daily verses


🔗 Useful Links

Firebase CLI: https://firebase.google.com/docs/cli

National Weather Service API: https://www.weather.gov/documentation/services-web-api

Bible API: https://bible-api.com/

OpenStreetMap Nominatim API: https://nominatim.org/


