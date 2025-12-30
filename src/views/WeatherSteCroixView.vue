<template>
  <h1>Météo Ste-Croix</h1>
  <div v-if="isLoading">Chargement...</div>
  <div v-else-if="error">Erreur: {{ error }}</div>
  <div v-else-if="weather">
    <img v-if="iconUrl" :src="iconUrl" alt="Icône météo" />
    <p>Température actuelle : {{ weather.main.temp }}</p>
  </div>
</template>

<script setup>
  import { ref, computed, onMounted } from 'vue'
  import WeatherService from '@/services/WeatherService'

  const weather = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  const iconUrl = computed(() => {
    if (weather.value && weather.value.weather && weather.value.weather[0]) {
      return `https://openweathermap.org/img/wn/${weather.value.weather[0].icon}@2x.png`
    }
    return ''
  })

  onMounted(async () => {
    isLoading.value = true
    try {
      const response = await WeatherService.getWeatherSteCroix()
      weather.value = response.data
    } catch (err) {
      console.log(err)
      error.value = err.message || 'Une erreur est survenue'
    } finally {
      isLoading.value = false
    }
  })
</script>

<style scoped></style>
