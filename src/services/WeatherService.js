import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Get API key from environment variables (Vite)
const API_KEY = import.meta.env.VITE_OWM_API_KEY

export default {
  getWeatherSteCroix() {
    return apiClient.get('/weather', {
      params: {
        q: 'Sainte-Croix',
        appid: API_KEY,
        units: 'metric',
        lang: 'fr',
      },
    })
  },
  getWeather(city) {
    return apiClient.get('/weather', {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'fr',
      },
    })
  },
}
