# Product Requirements Document: Cozy Pets

## 1. Project Overview
"Cozy Pets" is a 2D casual mobile game built with Vue 3 and Capacitor. The goal is to create a relaxing, non-punishing pet care experience where players care for animals to earn currency, which they use to collect more pets, skins ("coats"), and decorate their environment.

## 2. Tech Stack
* **Framework:** Vue 3 + Vite
* **State Management:** Pinia (with `pinia-plugin-persistedstate` for autosave)
* **Mobile Wrapper:** Capacitor (Android/iOS)
* **UI Library:** Tailwind CSS (for menus) + Custom Canvas or CSS Animations (for Pets)
* **Assets:** 2D Sprite Sheets (PNG)

## 3. Core Gameplay Loop
1.  **Care:** Player opens app -> Sees Pet is "Sad" (Low Stats).
2.  **Action:** Player feeds and pets the animal.
3.  **Reward:** Stats increase -> Pet becomes "Happy" -> Player earns Coins.
4.  **Spend:** Player goes to Shop -> Buys a new Rug or a "Blue Camo" coat for the Dog.
5.  **Expand:** Player saves up to buy a "Bunny License" -> Switches active pet to Bunny.

## 4. Feature Specifications

### A. The Pet System
* **Starter Pets:** User chooses 1 of 4 to start: **Capybara, Dog, Cat, Bunny**.
* **Pet State (Data Model):**
    * `species`: (e.g., 'capybara')
    * `skin`: (e.g., 'default_brown', 'gold_sparkle')
    * `hunger`: 0-100 (Decays -5 per hour).
    * `happiness`: 0-100 (Decays -5 per hour).
* **States & Animations:**
    * **Idle:** Standard standing/breathing.
    * **Happy:** Triggered after petting (hearts, jumping).
    * **Sad:** Triggered when stats < 30 (droopy ears, crying).
    * **Eating:** Triggered when food is dropped on them.

### B. Interactions & Economy
* **Feeding:**
    * Action: Drag food item from inventory to Pet.
    * Cost: Food items cost Coins to buy (e.g., Apple = 5 coins).
    * Effect: Hunger +20, Happiness +5.
* **Petting:**
    * Action: Tap/Rub the pet sprite.
    * Reward: +1 Coin (Cooldown: Max 10 coins per hour to prevent spam).
    * Effect: Happiness +10.

### C. The Shop & Inventory
* **Currency:** "Paws" (Coins).
* **Shop Categories:**
    1.  **Consumables:** Food (Apple, Steak, Carrot).
    2.  **Toys:** Permanent items (Ball, Yarn).
    3.  **Decor:** Room items (Wallpaper, Rugs, Plants).
    4.  **Coats:** New skins for unlocked pets.
    5.  **Adoption Center:** Unlock new species (e.g., Unlock Bunny = 500 Paws).
    6.  **Real Estate:** Unlock new background rooms (e.g., Kitchen, Garden).

### D. Room & Decoration
* **Slot System:** The room has fixed "Slots" to keep rendering simple.
    * *Background Slot* (Wallpaper)
    * *Floor Slot* (Rugs)
    * *Left Item Slot* (Plant/Lamp)
    * *Right Item Slot* (Toy box)
* **Logic:** Items purchased are added to `Inventory`. User selects `Inventory` > `Equip` to place them.

## 5. UI/UX Requirements (Mobile First)
* **Orientation:** Portrait Mode.
* **Main Screen:** Large view of the Pet and Room.
* **HUD:**
    * Top: Coin Balance, Settings.
    * Bottom: Action Bar (Feed, Shop, Swap Pet, Inventory).
* **Feedback:**
    * Haptic feedback on "Pet" interaction.
    * Floating text ("+5 Coins") when rewards are earned.

## 6. Future Constraints (Out of Scope for MVP)
* Pet Death (Pets never die, just stay sad).
* Breeding/Evolution.
* Multiplayer/Visiting friends.
