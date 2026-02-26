const functions = require("firebase-functions");
const fetch = require("node-fetch");

exports.getDashboardData = functions.https.onRequest(async (req, res) => {
  try {
    const location = req.query.location;

    if (!location) {
      return res.status(400).send("Location is required");
    }

    // Convert city/zip to lat/lon (OpenStreetMap Nominatim)
    const geoResponse = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${location}`
    );
    const geoData = await geoResponse.json();

    if (!geoData.length) {
      return res.status(404).send("Location not found");
    }

    const lat = geoData[0].lat;
    const lon = geoData[0].lon;

    // Get NWS gridpoint from lat/lon
    const pointResponse = await fetch(
      `https://api.weather.gov/points/${lat},${lon}`
    );
    const pointData = await pointResponse.json();

    const forecastUrl = pointData.properties.forecast;
    const alertsUrl = `https://api.weather.gov/alerts/active?point=${lat},${lon}`;

    // Get forecast
    const forecastResponse = await fetch(forecastUrl);
    const forecastData = await forecastResponse.json();

    //  Get alerts
    const alertsResponse = await fetch(alertsUrl);
    const alertsData = await alertsResponse.json();

    //  Get Bible verse
    const verseResponse = await fetch(
      "https://bible-api.com/?random=verse"
    );
    const verseData = await verseResponse.json();

    res.json({
      location: geoData[0].display_name,
      forecast: forecastData.properties.periods[0],
      alerts: alertsData.features,
      verse: verseData
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching data");
  }
});