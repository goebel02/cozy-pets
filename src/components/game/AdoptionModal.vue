<script setup lang="ts">
import { computed } from 'vue';
import { useGameStore } from '../../stores/gameStore';
import { PET_BLUEPRINTS } from '../../data/pets';

defineEmits(['close']);
const store = useGameStore();

const coins = computed(() => store.state.coins);

// Helper to check if we own a species
const isUnlocked = (species: string) => {
    return store.state.unlockedPets.some(p => p.species === species);
};

// Helper for active check
const isActive = (species: string) => {
    return store.activePet?.species === species;
};

const handleAction = (species: string, cost: number) => {
    console.log('handleAction clicked:', species, 'cost:', cost, 'owned:', isUnlocked(species));
    if (isUnlocked(species)) {
        store.switchPet(species);
    } else {
        if (coins.value >= cost) {
            store.adoptPet(species);
        } else {
            console.log('Not enough coins to adopt');
        }
    }
};
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="$emit('close')">
    <div class="bg-white w-full max-w-sm rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
      
      <!-- Header -->
      <div class="bg-purple-100 p-4 flex justify-between items-center border-b border-purple-200">
        <h2 class="text-xl font-bold text-purple-900">Adoption Center</h2>
        <div class="flex items-center gap-1 bg-white px-3 py-1 rounded-full shadow-sm">
            <span>🐾</span>
            <span class="font-bold">{{ coins }}</span>
        </div>
      </div>

      <!-- Pets Grid -->
      <div class="p-4 overflow-y-auto grid grid-cols-2 gap-3">
        <div v-for="pet in PET_BLUEPRINTS" :key="pet.species" 
             class="relative flex flex-col items-center p-3 rounded-lg border-2 shadow-sm transition-all text-center gap-2"
             :class="isActive(pet.species) ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200' : 'border-gray-200 bg-white'">
            
            <!-- Icon -->
            <div class="text-6xl filter" :class="!isUnlocked(pet.species) ? 'grayscale opacity-70' : ''">
                {{ pet.icon }}
            </div>
            
            <!-- Info -->
            <div>
                <h3 class="font-bold text-gray-800">{{ pet.name }}</h3>
                <p class="text-xs text-gray-500 line-clamp-2 h-8">{{ pet.description }}</p>
            </div>

            <!-- Action Button -->
            <button @click="handleAction(pet.species, pet.cost)" 
                    class="w-full py-2 rounded-lg font-bold text-xs transition-colors mt-auto"
                    :class="[
                        isActive(pet.species) 
                            ? 'bg-green-500 text-white cursor-default' 
                            : isUnlocked(pet.species)
                                ? 'bg-purple-500 hover:bg-purple-600 text-white'
                                : (coins >= pet.cost ? 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900' : 'bg-gray-200 text-gray-400 cursor-not-allowed')
                    ]"
                    :disabled="isActive(pet.species) || (!isUnlocked(pet.species) && coins < pet.cost)">
                
                <span v-if="isActive(pet.species)">Active</span>
                <span v-else-if="isUnlocked(pet.species)">Switch</span>
                <span v-else>Adopt ({{ pet.cost }})</span>
            </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="p-4 border-t border-gray-100 bg-gray-50">
        <button @click="$emit('close')" class="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-lg transition-colors">
            Close
        </button>
      </div>

    </div>
  </div>
</template>
