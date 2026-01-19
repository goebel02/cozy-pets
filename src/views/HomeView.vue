<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue';
import { useGameStore } from '../stores/gameStore';
import StatusHUD from '../components/game/StatusHUD.vue';
import PetDisplay from '../components/game/PetDisplay.vue';
import ShopModal from '../components/game/ShopModal.vue';
import AdoptionModal from '../components/game/AdoptionModal.vue';

const store = useGameStore();
let loopInterval: ReturnType<typeof setInterval>;

const showShop = ref(false);
const showAdoption = ref(false);

const inventoryItems = computed(() => {
    // Show all items for now so we can equip decor
    return store.state.inventory;
});

const roomState = computed(() => store.state.room);

const currentBackground = computed(() => {
   let bgName = roomState.value.background || 'bg_default.png';
   
   // Fix stale state: if legacy state has .jpg, swap to .png
   if (bgName.endsWith('.jpg')) {
       bgName = bgName.replace('.jpg', '.png');
   }

   // If the state somehow has no extension (legacy state), append .png
   const filename = bgName.includes('.') ? bgName : `${bgName}.png`;
   
   // Correct path: ../assets (one level up from views)
   const url = new URL(`../assets/room/${filename}`, import.meta.url).href;
   console.log('Resolving Background:', filename, '->', url);
   return url;
});

onMounted(() => {
  // Start the game loop
  loopInterval = setInterval(() => {
    store.gameLoop();
  }, 1000); // Run loop every 1 second for rapid testing
});

onUnmounted(() => {
  clearInterval(loopInterval);
});

// Actions
const handlePlay = () => {
    store.playWithPet();
};

const handleInventoryClick = (item: any) => {
    if (item.type === 'food') {
        store.feedPet(item.id);
    } else if (item.type === 'decor') {
        store.equipItem(item.id);
    }
};

</script>

<template>
  <div class="h-screen w-full bg-slate-50 flex flex-col p-4 overflow-hidden relative">
    
    <!-- HUD Layer -->
    <header class="z-20 w-full max-w-md mx-auto">
      <StatusHUD />
    </header>

    <!-- Main Game Area -->
    <main class="flex-1 flex flex-col items-center justify-center relative z-0 w-full max-w-md mx-auto">
        
        <!-- Room Container -->
        <div class="room-container relative w-full h-full flex flex-col items-center justify-end overflow-hidden bg-gray-200">
            
            <!-- Layer 1: Background (Z-0) -->
            <img :src="currentBackground" 
                 class="absolute top-0 left-0 w-full h-full object-cover z-0"
                 alt="Room Background" />

            <!-- Layer 2: Rug (Z-10) -->
            <!-- Placeholder div positioned on the floor -->
            <div class="absolute bottom-[20%] w-full h-[20%] z-10 flex justify-center items-center pointer-events-none">
                 <div v-if="roomState.rug === 'decor-rug-blue'"
                      class="w-64 h-24 bg-blue-400/80 rounded-[100%] border-4 border-blue-500 shadow-sm opacity-90 transform scale-x-150">
                 </div>
            </div>

            <!-- Layer 3: Pet (Z-20) -->
            <!-- Positioned to stand on the floor (visually inside Layer 2 area mainly) -->
            <div class="relative z-20 mb-[25%] pointer-events-auto">
                 <PetDisplay :pet="store.activePet" />
            </div>

            <!-- Layer 4: Furniture (Z-30) -->
            <!-- Two slots or just one big overlay -->
            <div class="absolute inset-0 z-30 pointer-events-none">
                <div v-if="roomState.furniture === 'decor-plant'"
                     class="absolute bottom-[25%] left-[5%] text-[5rem] filter drop-shadow-xl">
                    🪴
                </div>
                 <!-- Wood Paneling is actually a background item, handled in Layer 1, but if it was an item: -->
            </div>

        </div>

        <!-- Modals -->
        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
            <ShopModal v-if="showShop" @close="showShop = false" />
        </Transition>
        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
            <AdoptionModal v-if="showAdoption" @close="showAdoption = false" />
        </Transition>
    </main>

    <!-- Bottom Interface -->
    <footer class="w-full max-w-md mx-auto mt-auto flex flex-col gap-3">
      
      <!-- Inventory Bar (Horizontal Scroll) -->
      <div v-if="inventoryItems.length > 0" class="bg-white/80 backdrop-blur rounded-xl p-2 flex gap-2 overflow-x-auto shadow-sm min-h-[4rem] items-center">
         <button v-for="(item, idx) in inventoryItems" :key="idx" 
                 @click="handleInventoryClick(item)"
                 class="w-12 h-12 flex-shrink-0 bg-orange-100 border border-orange-200 rounded-lg flex items-center justify-center text-2xl hover:scale-110 transition-transform active:scale-95 shadow-sm"
                 :title="item.name">
            {{ item.icon }}
         </button>
      </div>
      <div v-else class="bg-white/50 rounded-xl p-2 text-center text-gray-400 text-xs py-4">
        Your inventory is empty. Visit the shop!
      </div>

      <!-- Action Bar -->
      <div class="bg-white rounded-xl shadow-lg p-3 grid grid-cols-3 gap-3">
            <button @click="showShop = true" 
                    class="bg-yellow-400 active:bg-yellow-500 text-yellow-900 font-bold py-4 rounded-xl shadow-md transition-transform active:scale-95 flex flex-col items-center justify-center leading-none">
              <span class="text-2xl mb-1">🏪</span>
              <span class="text-xs">Shop</span>
            </button>
            <button @click="showAdoption = true" 
                    class="bg-purple-500 active:bg-purple-600 text-white font-bold py-4 rounded-xl shadow-md transition-transform active:scale-95 flex flex-col items-center justify-center leading-none">
              <span class="text-2xl mb-1">🐾</span>
              <span class="text-xs">Pets</span>
            </button>
            <button @click="handlePlay" 
                    class="bg-blue-500 active:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-md transition-transform active:scale-95 flex flex-col items-center justify-center leading-none">
              <span class="text-2xl mb-1">👋</span>
              <span class="text-xs">Pet</span>
            </button>
      </div>
    </footer>

  </div>
</template>
