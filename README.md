# Restaurant Queuing/Booking App

A modern AngularJS application for booking restaurant reservations with OpenStreetMap integration.

## Features

- **Interactive Map**: Click on the map or use your current location to set your position
- **Restaurant Discovery**: View all nearby restaurants (both open and closed) after confirming your location
- **Smart Booking**: Book tables at restaurants with validation to prevent duplicate reservations
- **Dashboard**: View top-rated restaurants and current events/specials (buffets, discounts)

## Setup

1. Install dependencies:
```bash
npm install
```

2. **No API Key Required!** The app uses MapLibre GL JS with OpenStreetMap, which is completely free and doesn't require any API keys or payment.

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:8080`

## Usage

1. **Set Location**: Click on the map to set your location, or allow the browser to use your current location
2. **Confirm Location**: Click "Confirm Location" to see nearby restaurants
3. **Browse Restaurants**: View the list of restaurants with their status, ratings, and distance
4. **Book a Table**: Click on any restaurant to open the booking dialog
5. **View Dashboard**: Navigate to the Dashboard to see top restaurants and current events

## Technologies

- AngularJS 1.8.3
- MapLibre GL JS (free, open-source map library)
- OpenStreetMap (free map data)
- HTML5/CSS3
- Mock data service for development

## Project Structure

```
queuing-app/
├── index.html              # Main HTML file
├── js/
│   ├── app.js              # Angular app configuration
│   ├── services/
│   │   └── mockDataService.js  # Mock data service
│   └── controllers/
│       ├── mapController.js    # Map and booking controller
│       └── dashboardController.js  # Dashboard controller
├── views/
│   ├── map.html           # Map view template
│   └── dashboard.html     # Dashboard view template
├── styles/
│   └── main.css           # Main stylesheet
└── package.json           # Dependencies
```

## Mock Data

The app uses mock data for:
- 8 sample restaurants with various cuisines
- User booking history
- Current events and specials

All data is stored in the `MockDataService` and can be easily replaced with API calls.
