import type { Item } from '../types/game';

export const ITEMS: Item[] = [
    // Food
    {
        id: 'food-apple',
        type: 'food',
        name: 'Apple',
        cost: 5,
        effectValue: 10,
        icon: '🍎'
    },
    {
        id: 'food-steak',
        type: 'food',
        name: 'Steak',
        cost: 15,
        effectValue: 30,
        icon: '🥩'
    },
    {
        id: 'food-golden-treat',
        type: 'food',
        name: 'Golden Treat',
        cost: 50,
        effectValue: 50, // Hunger
        happinessValue: 20, // Happiness
        icon: '🌟'
    },

    // Toys (Permanent - but we'll treat them as single-use buys or just "in inventory" for now based on prompt asking to "Add to inventory")
    // The logic "Deduct coins and add item to inventory" applies to toys too.
    {
        id: 'toy-tennis-ball',
        type: 'toy',
        name: 'Tennis Ball',
        cost: 100,
        effectValue: 15, // Happiness when played with? Or just owning it?
        icon: '🎾'
    },
    {
        id: 'toy-squeaky-bone',
        type: 'toy',
        name: 'Squeaky Bone',
        cost: 250,
        effectValue: 30,
        icon: '🦴'
    },

    // Decor
    {
        id: 'decor-rug-blue',
        type: 'decor',
        name: 'Blue Rug',
        cost: 150,
        effectValue: 0,
        slot: 'rug',
        icon: '🟦'
    },
    {
        id: 'decor-plant',
        type: 'decor',
        name: 'Potted Plant',
        cost: 200,
        effectValue: 0,
        slot: 'furniture', // Maps to furnitureLeft or Right (logic will handle)
        icon: '🪴'
    },
    {
        id: 'decor-paneling',
        type: 'decor',
        name: 'Wood Paneling',
        cost: 500,
        effectValue: 0,
        slot: 'background',
        backgroundImage: 'paneling_bg.png',
        icon: '🪵'
    }
];
