<script setup lang="ts">
import { useGameStore } from '../../stores/gameStore';
import { computed } from 'vue';

const store = useGameStore();

const activePet = computed(() => store.activePet);
const coins = computed(() => store.state.coins);

// Helper to determine bar color
const getBarColor = (val: number) => {
  if (val > 70) return 'bg-green-500';
  if (val > 30) return 'bg-yellow-500';
  return 'bg-red-500';
};
const addCoins = () => {
  store.state.coins += 1000;
};
</script>

<template>
  <div class="w-full bg-white/90 backdrop-blur-sm shadow-sm p-4 rounded-xl flex flex-col gap-2">
    <!-- Top Row: Coins and Settings Placeholder -->
    <div class="flex justify-between items-center mb-2">
      <div class="flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full border border-yellow-200">
        <span class="text-xl">🐾</span>
        <span class="font-bold text-yellow-800">{{ coins }}</span>
        <button @click="addCoins" class="text-xs bg-yellow-300 hover:bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded ml-2 shadow-sm border border-yellow-400" title="Debug: Add 1000 Coins">
            +
        </button>
      </div>
      <div>
        <button class="p-2 text-gray-400 hover:text-gray-600">⚙️</button>
      </div>
    </div>

    <!-- Stats Bars -->
    <div v-if="activePet" class="space-y-2">
      
      <!-- Hunger -->
      <div class="flex items-center gap-2">
        <span class="w-20 text-xs font-bold text-gray-500">HUNGER</span>
        <div class="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div :class="['h-full transition-all duration-500', getBarColor(activePet.hunger)]"
               :style="{ width: `${activePet.hunger}%` }"></div>
        </div>
      </div>

      <!-- Happiness -->
      <div class="flex items-center gap-2">
        <span class="w-20 text-xs font-bold text-gray-500">HAPPINESS</span>
        <div class="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div :class="['h-full transition-all duration-500', getBarColor(activePet.happiness)]"
               :style="{ width: `${activePet.happiness}%` }"></div>
        </div>
      </div>

    </div>
  </div>
</template>
