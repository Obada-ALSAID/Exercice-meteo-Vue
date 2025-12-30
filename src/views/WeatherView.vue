<template>
  <WeatherForm @city-entered="searchCity" />
  <div v-if="isLoading">Chargement...</div>
  <div v-else-if="error">Erreur: {{ error }}</div>
  <div v-else-if="weather">
    <img v-if="iconUrl" :src="iconUrl" alt="Icône météo" />
    <p>Température actuelle : {{ weather.main.temp }}</p>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import WeatherService from '@/services/WeatherService'
  import WeatherForm from '@/components/WeatherForm.vue'

  const weather = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  const iconUrl = computed(() => {
    if (weather.value && weather.value.weather && weather.value.weather[0]) {
      return `https://openweathermap.org/img/wn/${weather.value.weather[0].icon}@2x.png`
    }
    return ''
  })

  const searchCity = async (city) => {
    isLoading.value = true
    error.value = null
    weather.value = null
    try {
      const response = await WeatherService.getWeather(city)
      weather.value = response.data
    } catch (err) {
      console.log(err)
      error.value = err.message || 'Ville non trouvée'
    } finally {
      isLoading.value = false
    }
  }
</script>

<style scoped></style>
