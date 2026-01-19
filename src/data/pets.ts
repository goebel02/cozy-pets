import type { PetSpecies } from '../types/game';

export interface PetBlueprint {
    species: PetSpecies;
    name: string; // Display name (e.g. "Stray Dog")
    cost: number;
    description: string;
    icon: string;
}

export const PET_BLUEPRINTS: PetBlueprint[] = [
    {
        species: 'Dog',
        name: 'Dog',
        cost: 0,
        description: 'A loyal companion.',
        icon: '🐶'
    },
    {
        species: 'Cat',
        name: 'Cat',
        cost: 500,
        description: 'Independent and fluffy.',
        icon: '🐱'
    },
    {
        species: 'Bunny',
        name: 'Bunny',
        cost: 1000,
        description: 'Hops around happily.',
        icon: '🐰'
    },
    {
        species: 'Capybara',
        name: 'Capybara',
        cost: 2500,
        description: 'The chillest pet.',
        icon: '🦫'
    }
];
