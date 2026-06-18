# Terra Null // Character Terminal

A mobile-first web character sheet for **Terra Null v0.5**, a sci-fi tactical tabletop RPG. Built with a CRT terminal aesthetic — amber-on-black, scanline overlays, monospace type, subtle flicker animations.

## Tech Stack

- **React 19** + **TypeScript 6** (Vite 8, ESM)
- **Tailwind CSS 4** via `@tailwindcss/vite` plugin
- **No backend** — all data persisted in `localStorage`
- **No routing library** — tab-based SPA with 4 panels
- Font: [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono) (Google Fonts)

## Running Locally

```bash
npm install
npm run dev        # Vite dev server with HMR
npm run build      # TypeScript check + Vite production build
npm run preview    # Preview production build
npm run lint       # ESLint
```

## Project Structure

```
src/
├── App.tsx                    # Root — tab router, hooks up useCharacter to panels
├── main.tsx                   # React 19 createRoot entry
├── index.css                  # Tailwind import, CRT theme tokens, global styles
├── types/
│   └── character.ts           # Core Character type and sub-types
├── data/
│   ├── classes.ts             # Class list enum
│   ├── species.ts             # 6 species with EVA die, grit bonus, auto-resistances
│   ├── classAbilities.ts      # All 7 classes: signature mechanic, abilities levels 1-5
│   ├── skills.ts              # 28 skills in 5 categories with attributes
│   ├── traits.ts              # 38 character traits (positive/negative/neutral) with bonus dice
│   ├── backgrounds.ts         # 12 backgrounds with skill proficiency + narrative hook
│   ├── weapons.ts             # 8 weapon models with dice/range/type templates
│   ├── statusEffects.ts       # 39 status effects (10 positive, 17 negative + customs)
│   └── wounds.ts              # Wound tables: 3 severities × 2 damage types × 8 entries
├── hooks/
│   ├── useCharacter.ts        # Central state hook — CRUD, class application, auto-save
│   ├── useCharacterTypes.ts   # Exported type for hook return value
│   └── useWizardState.ts      # Character creation wizard draft state management
├── utils/
│   ├── derivedStats.ts        # HP, MVMT, Init, Grit Cap, EVA, Pack/Belt slot formulas
│   ├── dice.ts                # rollDie(sides) utility
│   ├── background.ts          # Background application utility (skill bump + notes hook)
│   └── storage.ts             # localStorage save/load, JSON file export/import, migrations
├── components/
│   ├── Shell.tsx              # App shell — header, tab bar, system menu modal
│   ├── CharacterRoster.tsx    # Multi-character roster modal (create/switch/delete)
│   ├── TabBar.tsx             # 4-tab nav: Combat, Gear, Skills, Abilities
│   ├── shared/
│   │   ├── CrtPanel.tsx       # Collapsible section panel with CRT styling
│   │   ├── Modal.tsx          # Overlay dialog (slides from bottom on mobile)
│   │   └── PipTracker.tsx     # Reusable pip counter (HP, Shield, Grit, resources)
│   ├── combat/
│   │   ├── CombatPanel.tsx    # Combat tab layout
│   │   ├── IdentityBar.tsx    # Name, species, class, level selectors
│   │   ├── AttributeBlock.tsx # STR/AGL/MND/VIG with +/- (0-10)
│   │   ├── DerivedStats.tsx   # Computed stat grid (HP, MVMT, INIT, GRIT CAP, EVA, SHIELD)
│   │   ├── CombatTrackers.tsx # Live pip trackers for HP, Shield, Grit
│   │   ├── StatusEffects.tsx  # Active effects display + add/remove modal
│   │   ├── Resistances.tsx    # Damage modifiers (auto from species + manual)
│   │   ├── WeaponSummary.tsx  # Read-only equipped weapon card
│   │   └── WoundLog.tsx       # Wound list, roller, custom wound form
│   ├── gear/
│   │   ├── GearPanel.tsx      # Gear tab layout
│   │   ├── WeaponEditor.tsx   # Weapon model/mods/damage type editor
│   │   ├── ArmorEditor.tsx    # Jumpsuit + helmet with quality tiers and mod slots
│   │   └── ShieldGenEditor.tsx# Shield generator config
│   ├── skills/
│   │   └── SkillsPanel.tsx    # 28 skills organized by category with proficiency pips
│   ├── abilities/
│   │   ├── AbilitiesPanel.tsx # Abilities tab layout
│   │   ├── TraitsPanel.tsx    # Trait display with level pips + picker
│   │   ├── TraitPickerModal.tsx # Modal for selecting traits by category
│   │   ├── ClassAbilities.tsx # Ability list, picker modal, custom ability form
│   │   ├── ResourceTracker.tsx# Class resource pool (Rig Points, Swarm Tokens, etc.)
│   │   └── NotesCredits.tsx   # Credits currency + free-form notes
│   └── wizard/
│       ├── CharacterWizard.tsx # 8-step character creation wizard container
│       └── steps/             # Individual wizard step components (class, species, attrs, background, skills, kit, traits, review)
```

## Application Tabs

### Combat

The primary gameplay tab, containing:

- **Identity Bar** — Character name (editable), species selector (6 options), class selector (7 options) with confirmation dialog on change, level selector (1-5), background selector with narrative hook
- **Attributes** — STR, AGL, MND, VIG with +/- buttons, clamped 0-10
- **Derived Stats** (computed, read-only):
  - `HP = 1 + VIG`
  - `MVMT = clamp(2 + AGL, 3, 8)`
  - `INIT = AGL + MND`
  - `GRIT CAP = max(0, 1 + floor(VIG/2) + species_bonus - wound_reduction)`
  - `EVA = species die (d6/d8/d10) + equipment bonuses`
  - `SHIELD = shieldGenerator.maxCharges`
- **Combat Trackers** — Pip-based trackers for HP (red), Shield Charges (amber, conditional on having a shield), and Grit (green) with +/- buttons
- **Status Effects** — Active effects shown as removable pills (green=positive, red=negative). Modal to add from 39 predefined effects or create custom effects with positive/negative toggle
- **Resistances** — Species auto-resistances (read-only) + manual entries. Each has damage type (Kinetic/Energy/Melee), effect (Resistance/Weakness), and scope (HP/Shield/Both)
- **Weapon Summary** — Read-only card showing equipped weapon stats
- **Wound Log** — Lists active wounds with severity coloring, effect, and cure. Includes a wound roller (select damage type → roll d8 → select from severity-appropriate table → preview → accept) and custom wound form

### Gear

Equipment management:

- **Weapon Editor** — Select weapon model (populates dice/range from template), override damage type, manage mods. 8 models: Hand Cannon (1d4), Machine Pistol (2d6), Carbine (3d8), Shotgun (6d6), Sniper Rifle (1d4), Energy Blade (3d4), Impact Hammer (2d6), Power Fist (2d8)
- **Armor Editor** — Jumpsuit (4 quality tiers: Poor/Standard/Enhanced/Prototype with 0-3 mod slots, EVA bonus, custom effect) and Helmet (Standard/Prototype with 1-2 mod slots)
- **Shield Generator** — Name, max charges, bonus effect description
- **Special Item** — Name, description, EVA bonus
- **Pack Inventory** — STR-based slot count (4-8), items with name + notes
- **Toolbelt Inventory** — STR-based slot count (2-6), items with name + notes

### Skills

28 skills in 5 categories, each tied to an attribute:

| Category | Skills | Attribute |
|----------|--------|-----------|
| Social | Persuasion, Intimidation, Wit, Awareness, Decorum, Streetwise | MND (Intimidation: VIG) |
| Physical | Brawn, Athletics, Sleight of Hand, Reflex, Stealth, Endurance | STR/AGL/VIG varies |
| Mental | Medicine, History, Biology, Geology | MND |
| Practical | Hacking, Engineering, Robotics, Piloting, Navigation, Gunnery, Tracking | MND (Piloting/Gunnery: AGL) |
| Weapons | Hand Cannons, Machine Pistols, Carbines, Shotguns, Sniper Rifles, Energy Blades, Power Fists, Impact Hammers | AGL |

Proficiency levels 0-4 (weapons: 0-1) determine the skill die: d10 → d8 → d6 → d4 → d3. Roll is `attribute + skill_die`.

### Abilities

- **Traits** — Character personality traits (Positive/Negative/Neutral) with levels 1-5. Each level grants bonus dice (+1/+1/+2/+2/+3). Level 5 triggers a Compulsion mechanic. Traits level up when invoked in play, down when acted against. At level 0, a trait can be swapped for an adjacent category. Picker modal organizes 38 traits across 3 categories
- **Signature Mechanic** — Read-only display of the class's core passive ability
- **Class Abilities** — List of learned abilities with level/starting tags. Picker modal organizes available abilities by level (starting choices + levels 2-5) and enforces selection limits per tier. Choose-1 tiers (all level tiers) auto-swap when clicking a different option. Choose-N tiers (e.g., Commander's "choose 2 from 3") disable remaining options at capacity until one is deselected. Selected abilities are highlighted with an amber border and checkmark; clicking a selected ability deselects it. All tiers up to the character's current level are shown, so previous unchosen slots can be filled or swapped at any time. Supports custom abilities with name, description, level assignment
- **Resource Tracker** — Class-specific resource pool (e.g., Rig Points for Technician, Swarm Tokens for Nanobiotic) with editable name, max, and pip tracker. Hidden entirely for classes with no resource defined (Operative, Vanguard, Wraith, Commander, Graviton)
- **Notes & Credits** — Currency field and large free-form textarea

## Species

| Species | EVA Die | Grit Cap Bonus | Auto Resistances |
|---------|---------|----------------|------------------|
| Terran | d8 | 0 | — |
| Florian | d6 | 0 | Melee weakness |
| Simulant | d8 | 0 | — |
| K'thresh | d6 | 0 | — |
| Keridan | d10 | +1 | Kinetic resistance (HP), Energy weakness (HP) |
| Saurid | d10 | 0 | Melee resistance |

## Classes

7 playable classes, each with a signature mechanic, starting abilities, and progressive unlocks at levels 2-5:

| Class | Signature Mechanic | Resource |
|-------|--------------------|----------|
| Operative | Exploit (mark enemies on miss) | Grit |
| Vanguard | Pressure (tokens on adjacent enemies) | Grit |
| Technician | Rig Points (deploy constructs/devices) | Rig Points (3/session) |
| Wraith | Cloaking Device (toggle visibility) | Grit |
| Commander | Directives (party-wide passive buffs) | Grit |
| Graviton | Graviton Gauntlet (gravity/probability) | Grit |
| Nanobiotic | Nanobot Swarm (deploy/consume tokens) | Swarm Tokens |

## Wound System

When a character takes HP damage, they risk wounds. Wound severity escalates:

- **0 wounds**: Superficial (minor penalties)
- **1 wound**: Serious (significant mechanical impact)
- **2+ wounds**: Critical (potentially lethal)

Each wound permanently reduces Grit Cap by 1. Wound tables are split by damage type (Kinetic/Energy), each with 8 entries per severity tier (rolled on d8).

## Multi-Character Roster

The app supports multiple characters via a roster system accessible from the header:

- **Character Switcher** — Tap the character name in the header to open the Personnel Roster modal
- **Create** — "+ New Personnel" in the roster or "New Character" in the system menu opens the 8-step Character Creation Wizard. "Quick Create (Blank)" is available for manual setup
- **Switch** — Tap any roster entry to load that character; all data is preserved independently
- **Delete** — DEL button on each entry (hidden when only 1 character remains) with inline "PURGE RECORD?" confirmation
- **Migration** — Existing single-character data is auto-migrated to the roster format on first load. v0.5 migration adds traits/background fields and renames Mantid → K'thresh

### Storage Schema

Each character is stored independently in `localStorage`:

| Key | Value |
|-----|-------|
| `terra-null-roster` | Lightweight index: `{ id, name, class, level }[]` |
| `terra-null-active` | UUID of the currently active character |
| `terra-null-char-{id}` | Full character JSON per character |

## Persistence & Data

- **Auto-save**: Character state saves to `localStorage` on every change, roster index stays in sync
- **Export**: Downloads active character as a `.terra-null.json` file
- **Import**: Upload a `.terra-null.json` file — imports as a new roster entry with a fresh UUID
- **New Character**: Creates a blank character added to the roster (replaces the old "Reset All")
- **Clear All Characters**: Purges all character data from localStorage and creates a fresh blank character (requires confirmation)

## UI Design

CRT terminal aesthetic with custom Tailwind theme tokens:

- **Background**: `#0a0a0a` (near-black)
- **Primary text**: `#FFB000` (amber) with glow effects
- **Accent**: `#39FF14` (green) for positive indicators
- **Alert**: `#FF3333` (red) for damage/negative indicators
- **Effects**: Scanline overlay, subtle flicker animation, custom scrollbar
- **Mobile-first**: Touch-optimized, no pinch-zoom, modals slide from bottom on small screens
- **Font**: Share Tech Mono (monospace)

## Status

**Current version**: v0.5 (in development)

This is a client-side-only character sheet tool — no accounts, no server, no database. All character data lives in the browser's localStorage.

### v0.5 Changes

- **Character Creation Wizard** — 8-step guided flow: Class → Species → Attributes (Standard Spread or Random Roll) → Background → Skills (7 picks) → Kit → Traits & Name → Review
- **Traits System** — 38 personality traits across 3 categories (Positive/Negative/Neutral) with leveled bonus dice and Compulsion mechanic at level 5
- **Backgrounds** — 12 backgrounds each granting a skill proficiency and narrative hook (auto-appended to notes)
- **Species Rename** — Mantid renamed to K'thresh with automatic migration of existing characters
- **Clear All Characters** — System menu "Clear All Characters" button with inline "PURGE ALL RECORDS?" confirmation. Wipes all characters and creates a fresh blank one
- **First-Load Wizard** — Character Creation Wizard auto-opens when the app launches with no existing characters, guiding new users through character setup
