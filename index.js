import dotenv from "dotenv";
import express from "express";
import axios from "axios";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.WEATHER_API_KEY; // Ensure you have your API key in a .env file

app.use(express.static("public"));

app.get("/weather", async (req, res) => {
  const city = req.query.city;
  const apiKey = API_KEY;
  if (!city) {
    return res.status(400).json({ error: "City parameter is required" });
  }
  try {
   const response = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
   
    const data = response.data;
    const pop = data.list[0].pop * 100;
    const weatherData = {
    city: data.city.name,
    temperature: data.list[0].main.temp,
    condition: data.list[0].weather[0].description,
    precipitation: data.list[0].rain ? data.list[0].rain['3h'] : 0, // mm/h
    humidity: data.list[0].main.humidity, // %
    wind: data.list[0].wind.speed, // m/s
    rainChance: `${Math.round(pop)}%`
  };
  res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
