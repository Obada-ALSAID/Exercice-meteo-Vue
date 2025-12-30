<template>
  <form class="review-form" @submit.prevent="onSubmit">
    <h1>Météo d'une ville</h1>
    <label for="city">Entrez une ville:</label>
    <input id="city" v-model.trim="cityname" />
    <input class="button" type="submit" value="Valider" />
  </form>
</template>

<script setup>
  import { ref } from 'vue'

  const emit = defineEmits(['city-entered'])
  const cityname = ref('')

  const onSubmit = () => {
    emit('city-entered', cityname.value)
  }
</script>

<style scoped>
  .review-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .button {
    margin-top: 10px;
    padding: 8px 16px;
    cursor: pointer;
  }
</style>
