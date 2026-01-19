export type PetSpecies = 'Capybara' | 'Dog' | 'Cat' | 'Bunny';
export type ItemType = 'food' | 'toy' | 'decor';

export interface Pet {
    id: string;
    species: PetSpecies;
    skin: string;
    hunger: number;
    happiness: number;
    isUnlocked: boolean;
}

export interface Item {
    id: string;
    type: ItemType;
    name: string;
    cost: number;
    effectValue: number; // For food: hunger restored. For toy: happiness.
    happinessValue?: number; // Optional secondary effect (e.g. for Golden Treat)
    slot?: 'background' | 'rug' | 'furniture'; // For decor items
    backgroundImage?: string; // For background items (filename with extension)
    icon?: string; // Optional icon path
}

export interface GameState {
    coins: number;
    activePetId: string;
    inventory: Item[];
    unlockedPets: Pet[];
    room: {
        background: string; // e.g., 'bg_default'
        rug: string | null;
        furniture: string | null;
    };
    lastDecayTime: number; // Timestamp for calculating offline decay
}

export const CONSTANTS = {
    MAX_HUNGER: 100,
    MAX_HAPPINESS: 100,
    DECAY_RATE: 5, // Stats lost per hour
    TICK_RATE: 60000, // Update every minute
} as const;
