<script setup lang="ts">
import { computed } from 'vue';
import { useGameStore } from '../../stores/gameStore';
import { ITEMS } from '../../data/items';

const emit = defineEmits(['close']);
const store = useGameStore();

const coins = computed(() => store.state.coins);

/* 
  Ideally we separate "Shop Items" from "Game Items" but since ITEMS matches 1:1 with what's sold:
  We just iterate ITEMS. 
*/

function buy(itemId: string) {
    store.buyItem(itemId);
}

function canAfford(cost: number) {
    return coins.value >= cost;
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="$emit('close')">
    <div class="bg-white w-full max-w-sm rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
      
      <!-- Header -->
      <div class="bg-yellow-100 p-4 flex justify-between items-center border-b border-yellow-200">
        <h2 class="text-xl font-bold text-yellow-900">Pet Shop</h2>
        <div class="flex items-center gap-1 bg-white px-3 py-1 rounded-full shadow-sm">
            <span>🐾</span>
            <span class="font-bold">{{ coins }}</span>
        </div>
      </div>

      <!-- Items Grid -->
      <div class="p-4 overflow-y-auto grid grid-cols-1 gap-3">
        <div v-for="item in ITEMS" :key="item.id" 
             class="flex items-center gap-3 p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white">
            
            <!-- Icon -->
            <div class="text-4xl w-12 text-center">{{ item.icon || '📦' }}</div>
            
            <!-- Info -->
            <div class="flex-1">
                <h3 class="font-bold text-gray-800">{{ item.name }}</h3>
                <p class="text-xs text-gray-500">
                    <span v-if="item.effectValue && item.type==='food'">+{{item.effectValue}} Hunger</span>
                    <span v-if="item.happinessValue"> +{{item.happinessValue}} Happy</span>
                </p>
            </div>

            <!-- Buy Button -->
            <button @click="buy(item.id)" 
                    :disabled="!canAfford(item.cost)"
                    class="px-4 py-2 rounded-lg font-bold text-sm transition-colors flex items-center gap-1"
                    :class="canAfford(item.cost) ? 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900 shadow-sm' : 'bg-gray-200 text-gray-400 cursor-not-allowed'">
                <span>{{ item.cost }}</span> 🐾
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
