<script setup lang="ts">
import { computed } from 'vue';
import type { Pet } from '../../types/game';

const props = defineProps<{
  pet: Pet | undefined
}>();

const isSad = computed(() => {
  if (!props.pet) return false;
  return props.pet.happiness < 30 || props.pet.hunger < 30;
});

const isHappy = computed(() => {
  if (!props.pet) return false;
  return props.pet.happiness > 70 && props.pet.hunger > 70;
});

const currentSprite = computed(() => {
  if (!props.pet) return '';
  const species = props.pet.species.toLowerCase();
  const mood = isSad.value ? 'sad' : 'default';
  
  // Use Vite's URL handling for dynamic assets
  return new URL(`../../assets/sprites/${species}_${mood}.png`, import.meta.url).href;
});

const moodText = computed(() => {
  if (!props.pet) return '...';
  if (isHappy.value) return 'Happy';
  if (isSad.value) return 'Sad';
  return 'Okay';
});
</script>

<template>
  <div v-if="pet" 
       class="relative flex flex-col items-center justify-center transition-all duration-500">
    
    <!-- Pet Sprite -->
    <div class="relative w-64 h-64 flex items-center justify-center">
        <img :src="currentSprite" 
             :alt="pet.species"
             class="object-contain w-full h-full transition-all duration-500"
             :class="{
               'animate-bounce-gentle': isHappy
             }" 
        />
    </div>

    <h2 class="text-2xl font-bold text-gray-800 mt-4">{{ pet.species }}</h2>
    <p class="text-gray-600 italic">{{ moodText }}</p>
    
    <!-- Debug details -->
    <div class="mt-2 text-xs text-center text-gray-500 font-mono bg-gray-100 p-2 rounded">
      Hunger: {{ pet.hunger }} | Happiness: {{ pet.happiness }}
    </div>
  </div>
  <div v-else class="text-gray-400">
    No Active Pet
  </div>
</template>

<style scoped>
@keyframes bounce-gentle {
  0%, 100% { transform: translateY(-5%); }
  50% { transform: translateY(0); }
}

.animate-bounce-gentle {
  animation: bounce-gentle 2s infinite;
}
</style>

