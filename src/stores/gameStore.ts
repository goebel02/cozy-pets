import { defineStore } from 'pinia'; // Store definition
import { ref, computed } from 'vue';
import type { GameState } from '../types/game';
import { CONSTANTS } from '../types/game';
import { ITEMS } from '../data/items';
import { PET_BLUEPRINTS } from '../data/pets';

export const useGameStore = defineStore('game', () => {
    // --- State ---
    const state = ref<GameState>({
        coins: 0,
        activePetId: 'pet-dog-01',
        inventory: [],
        unlockedPets: [
            {
                id: 'pet-dog-01',
                species: 'Dog',
                skin: 'default',
                hunger: CONSTANTS.MAX_HUNGER, // Start full
                happiness: CONSTANTS.MAX_HAPPINESS, // Start happy
                isUnlocked: true,
            }
        ],
        room: {
            background: 'bg_default.png',
            rug: null,
            furniture: null
        },
        lastDecayTime: Date.now(),
    });

    // --- Getters ---
    const activePet = computed(() => {
        return state.value.unlockedPets.find(p => p.id === state.value.activePetId);
    });

    // --- Actions ---

    function buyItem(itemId: string) {
        const item = ITEMS.find(i => i.id === itemId);
        if (!item) return;

        if (state.value.coins >= item.cost) {
            state.value.coins -= item.cost;
            state.value.inventory.push(item);
        }
    }

    function feedPet(itemId: string) {
        if (!activePet.value) return;

        // Find item in inventory
        const itemIndex = state.value.inventory.findIndex(i => i.id === itemId);
        if (itemIndex === -1) {
            // Check if it's a "debug" call or we just don't have it
            return;
        }

        const item = state.value.inventory[itemIndex];
        if (!item) return;

        // Apply effects
        const hungerHeal = item.effectValue || 0;
        const happinessHeal = item.happinessValue || 0; // Secondary effect

        activePet.value.hunger = Math.min(activePet.value.hunger + hungerHeal, CONSTANTS.MAX_HUNGER);
        activePet.value.happiness = Math.min(activePet.value.happiness + happinessHeal, CONSTANTS.MAX_HAPPINESS);

        // Remove 1 from inventory
        state.value.inventory.splice(itemIndex, 1);
    }

    function equipItem(itemId: string) {
        // Verify ownership
        const ownedItem = state.value.inventory.find(i => i.id === itemId);
        if (!ownedItem) return;

        // Look up fresh definition to handle metadata updates (like fixed image paths)
        const itemDef = ITEMS.find(i => i.id === itemId);
        if (!itemDef || itemDef.type !== 'decor' || !itemDef.slot) return;

        // Apply to slot
        if (itemDef.slot === 'background') {
            // Use property from fresh definition
            state.value.room.background = itemDef.backgroundImage || `${itemDef.id}.png`;
        } else if (itemDef.slot === 'rug') {
            state.value.room.rug = itemDef.id;
        } else if (itemDef.slot === 'furniture') {
            state.value.room.furniture = itemDef.id;
        }
    }

    function adoptPet(species: string) {
        console.log('adoptPet called for:', species);
        const blueprint = PET_BLUEPRINTS.find(p => p.species === species);
        if (!blueprint) {
            console.error('Blueprint not found for:', species);
            return;
        }

        if (state.value.coins < blueprint.cost) {
            console.warn('Not enough coins:', state.value.coins, 'needed:', blueprint.cost);
            return;
        }

        // Deduct
        state.value.coins -= blueprint.cost;

        // Create new pet instance
        const newPet = {
            id: `pet-${species.toLowerCase()}-${Date.now()}`,
            species: blueprint.species,
            skin: 'default',
            hunger: CONSTANTS.MAX_HUNGER,
            happiness: CONSTANTS.MAX_HAPPINESS,
            isUnlocked: true
        };
        console.log('Creating new pet:', newPet);

        state.value.unlockedPets.push(newPet);
        state.value.activePetId = newPet.id;
        console.log('Pet adopted and set active. unlockedPets:', state.value.unlockedPets);
    }

    function switchPet(species: string) {
        console.log('switchPet called for:', species);
        const pet = state.value.unlockedPets.find(p => p.species === species);
        if (pet) {
            state.value.activePetId = pet.id;
            console.log('Active pet switched to:', pet.id);
        } else {
            console.warn('Pet not found in unlocked list for species:', species);
        }
    }

    function playWithPet() {
        if (!activePet.value) return;

        activePet.value.happiness = Math.min(activePet.value.happiness + 10, CONSTANTS.MAX_HAPPINESS);
        state.value.coins += 1;
    }

    function gameLoop() {
        const now = Date.now();
        let elapsedMs = now - state.value.lastDecayTime;

        console.log('GameLoop Tick:', { now, last: state.value.lastDecayTime, elapsedMs });

        // Safety: If time is negative (clock skew) or absurdly large? 
        // Or if strictly driven by the 5s interval, just force a tick.
        if (elapsedMs < 0) {
            state.value.lastDecayTime = now;
            elapsedMs = 0;
        }

        // Just check if *some* reasonable time passed, or if we want to force it per interval.
        // Since we call this every 5s, let's accept anything > 1s to avoid double-ticks.
        if (elapsedMs >= 1000) {
            console.log('Decaying stats...');
            const decayAmount = 5;

            state.value.unlockedPets.forEach(pet => {
                pet.hunger = Math.max(0, pet.hunger - decayAmount);
                pet.happiness = Math.max(0, pet.happiness - decayAmount);
            });
            // Reset logic: Update to NOW to restart the counter.
            state.value.lastDecayTime = now;
        }
    }

    // Debug action to force decay
    function debugDecay() {
        console.log('Force Decay called');
        if (!activePet.value) return;
        activePet.value.hunger = Math.max(0, activePet.value.hunger - 5);
        activePet.value.happiness = Math.max(0, activePet.value.happiness - 5);
    }

    return {
        state,
        activePet,
        adoptPet,
        switchPet,
        buyItem,
        equipItem,
        feedPet,
        playWithPet,
        gameLoop,
        debugDecay
    };
}, {
    persist: true,
});
