// Per-tier Achievement Diary requirements (skill levels, quest points, quests,
// and other unlocks), keyed by RuneProfile's diary area name and tier. Sourced
// once from each "<Area> Diary" page's requirement overview on the OSRS Wiki and
// baked in statically, same as boss-info.ts. Skill keys match WOM's skill
// metrics; quest names match RuneProfile's quest list.

export interface DiaryTierRequirements {
  /** Level needed per skill, plus `combat` for a combat-level requirement. */
  skills: Record<string, number>;
  /** Skills whose level can't be met with a temporary boost. */
  notBoostable?: string[];
  questPoints?: number;
  /** Lumbridge & Draynor Elite needs every quest rather than a named list. */
  allQuests?: boolean;
  quests: string[];
  /** Free-text unlocks the APIs can't check (minigames, partial quests, kills). */
  other: string[];
}

export const DIARY_REQUIREMENTS: Record<string, Record<string, DiaryTierRequirements>> = {
  'Ardougne': {
    Easy: {
      skills: { thieving: 5 },
      quests: ['Biohazard', 'Rune Mysteries'],
      other: [],
    },
    Medium: {
      skills: { strength: 38, agility: 39, smithing: 1, ranged: 25, thieving: 38, crafting: 49, firemaking: 50, magic: 51, fletching: 1, woodcutting: 36, farming: 31, construction: 10 },
      questPoints: 20,
      quests: ['Enlightened Journey', 'The Hand in the Sand', 'Rune Mysteries', 'Tower of Life', 'Underground Pass'],
      other: ['Started Fairytale II - Cure a Queen', 'Started Sea Slug', 'Partial completion of Watchtower'],
    },
    Hard: {
      skills: { mining: 52, strength: 50, agility: 56, smithing: 68, herblore: 45, fishing: 53, ranged: 60, thieving: 72, cooking: 53, prayer: 42, crafting: 50, firemaking: 50, magic: 66, fletching: 5, woodcutting: 50, runecrafting: 65, farming: 70, construction: 50, hunter: 59 },
      questPoints: 107,
      quests: ['Enlightened Journey', 'The Hand in the Sand', 'Legends\' Quest', 'Monkey Madness I', 'Mourning\'s End Part II', 'Rune Mysteries', 'Tower of Life', 'Watchtower'],
      other: ['Started Fairytale II - Cure a Queen', 'Started Sea Slug'],
    },
    Elite: {
      skills: { mining: 52, strength: 50, agility: 90, smithing: 91, herblore: 45, fishing: 81, ranged: 60, thieving: 82, cooking: 91, prayer: 42, crafting: 50, firemaking: 50, magic: 94, fletching: 69, woodcutting: 50, runecrafting: 65, farming: 85, construction: 50, hunter: 59 },
      notBoostable: ['fishing'],
      questPoints: 107,
      quests: ['Desert Treasure I', 'Enlightened Journey', 'The Hand in the Sand', 'Haunted Mine', 'Legends\' Quest', 'Monkey Madness I', 'Mourning\'s End Part II', 'Rune Mysteries', 'Tower of Life', 'Watchtower'],
      other: ['Started Fairytale II - Cure a Queen', 'Started Sea Slug', 'Reach 800,000 Nightmare Zone points (or 400,000 with the hard tier of the Combat Achievements)'],
    },
  },
  'Desert': {
    Easy: {
      skills: { thieving: 21, hunter: 5 },
      quests: [],
      other: ['Started Icthlarin\'s Little Helper'],
    },
    Medium: {
      skills: { mining: 37, agility: 30, herblore: 36, ranged: 37, thieving: 37, prayer: 43, crafting: 50, firemaking: 45, magic: 39, woodcutting: 35, slayer: 22, construction: 20, hunter: 47 },
      notBoostable: ['prayer', 'crafting'],
      quests: ['Eagles\' Peak', 'Enakhra\'s Lament', 'The Golem', 'Spirits of the Elid'],
      other: ['Started Icthlarin\'s Little Helper'],
    },
    Hard: {
      skills: { attack: 50, mining: 60, agility: 70, smithing: 68, defence: 40, herblore: 36, ranged: 40, thieving: 65, prayer: 43, crafting: 61, firemaking: 60, magic: 68, fletching: 10, woodcutting: 55, slayer: 65, construction: 20, hunter: 47, combat: 85 },
      notBoostable: ['mining', 'defence', 'ranged', 'prayer', 'crafting', 'woodcutting'],
      quests: ['Contact!', 'Desert Treasure I', 'Dream Mentor', 'Eagles\' Peak', 'Enakhra\'s Lament', 'The Feud', 'The Golem', 'Spirits of the Elid'],
      other: ['Defeat the Kalphite Queen'],
    },
    Elite: {
      skills: { attack: 50, mining: 60, agility: 70, smithing: 68, defence: 40, herblore: 36, ranged: 40, thieving: 91, cooking: 85, prayer: 85, crafting: 61, firemaking: 60, magic: 94, fletching: 95, woodcutting: 55, slayer: 65, construction: 78, hunter: 47, combat: 85 },
      notBoostable: ['mining', 'defence', 'ranged', 'thieving', 'prayer', 'crafting', 'woodcutting'],
      quests: ['Contact!', 'Desert Treasure I', 'Dream Mentor', 'Eagles\' Peak', 'Enakhra\'s Lament', 'The Feud', 'The Golem', 'Spirits of the Elid'],
      other: ['Defeat the Kalphite Queen and obtain her (tattered) head', 'Open the Grand Gold Chest in the final room of Pyramid Plunder'],
    },
  },
  'Falador': {
    Easy: {
      skills: { mining: 10, agility: 5, smithing: 13, construction: 16 },
      quests: ['Doric\'s Quest', 'The Knight\'s Sword'],
      other: [],
    },
    Medium: {
      skills: { mining: 40, strength: 37, agility: 42, smithing: 13, defence: 20, ranged: 19, thieving: 40, cooking: 20, prayer: 10, crafting: 40, firemaking: 49, magic: 37, fletching: 1, woodcutting: 30, slayer: 32, farming: 23, construction: 16 },
      questPoints: 12,
      quests: ['Doric\'s Quest', 'The Knight\'s Sword', 'Recruitment Drive', 'Skippy and the Mogres'],
      other: ['Partial completion of Ratcatchers'],
    },
    Hard: {
      skills: { attack: 1, mining: 60, strength: 37, agility: 59, smithing: 13, defence: 50, ranged: 19, herblore: 52, fishing: 53, thieving: 58, cooking: 53, prayer: 70, crafting: 40, firemaking: 49, magic: 37, fletching: 1, woodcutting: 71, runecrafting: 56, slayer: 72, farming: 45, construction: 16 },
      questPoints: 55,
      quests: ['Doric\'s Quest', 'Grim Tales', 'Heroes\' Quest', 'The Knight\'s Sword', 'Skippy and the Mogres', 'The Slug Menace'],
      other: ['Access to the Warriors\' Guild', 'Partial completion of Ratcatchers', 'Defeat the Giant Mole', 'Acquire a prospector helmet from the Motherlode Mine'],
    },
    Elite: {
      skills: { attack: 1, mining: 60, strength: 37, agility: 80, smithing: 13, defence: 50, ranged: 19, herblore: 81, fishing: 53, thieving: 58, cooking: 53, prayer: 70, crafting: 40, firemaking: 49, magic: 37, fletching: 1, woodcutting: 75, runecrafting: 88, slayer: 72, farming: 91, construction: 16 },
      questPoints: 55,
      quests: ['Doric\'s Quest', 'Grim Tales', 'Heroes\' Quest', 'The Knight\'s Sword', 'Skippy and the Mogres', 'The Slug Menace'],
      other: ['Access to the Warriors\' Guild', 'Partial completion of Ratcatchers', 'Defeat the Giant Mole', 'Reach the rank of White Knight Master', 'Acquire a prospector helmet from the Motherlode Mine', 'Completion of all quests, discovery of all music tracks, or level 99 in any skill'],
    },
  },
  'Fremennik': {
    Easy: {
      skills: { mining: 20, smithing: 20, thieving: 5, crafting: 23, firemaking: 15, woodcutting: 15, hunter: 11 },
      quests: ['The Fremennik Trials'],
      other: ['Started The Giant Dwarf', 'Started Troll Stronghold'],
    },
    Medium: {
      skills: { mining: 40, agility: 35, smithing: 50, defence: 30, thieving: 42, crafting: 31, firemaking: 40, woodcutting: 50, slayer: 47, construction: 37, hunter: 35 },
      quests: ['Between a Rock...', 'Eagles\' Peak', 'Horror from the Deep'],
      other: ['Started Fairytale II - Cure a Queen', 'Started The Giant Dwarf', 'Started Troll Stronghold', 'Partial completion of Olaf\'s Quest'],
    },
    Hard: {
      skills: { mining: 70, agility: 35, smithing: 60, defence: 40, herblore: 66, fishing: 53, thieving: 75, cooking: 53, crafting: 61, firemaking: 49, magic: 72, woodcutting: 56, slayer: 47, construction: 37, hunter: 55 },
      notBoostable: ['smithing', 'defence', 'crafting', 'firemaking'],
      questPoints: 55,
      quests: ['Between a Rock...', 'Eadgar\'s Ruse', 'Eagles\' Peak', 'Horror from the Deep', 'Lunar Diplomacy', 'Throne of Miscellania'],
      other: ['Started Fairytale II - Cure a Queen', 'Started The Giant Dwarf', 'Partial completion of The Fremennik Isles', 'Partial completion of Olaf\'s Quest'],
    },
    Elite: {
      skills: { hitpoints: 70, mining: 70, strength: 70, agility: 80, smithing: 60, defence: 40, herblore: 66, fishing: 53, ranged: 70, thieving: 75, cooking: 53, crafting: 80, firemaking: 49, magic: 72, woodcutting: 56, runecrafting: 82, slayer: 83, construction: 37, hunter: 55 },
      notBoostable: ['hitpoints', 'strength', 'smithing', 'defence', 'ranged', 'firemaking'],
      questPoints: 55,
      quests: ['Between a Rock...', 'Eadgar\'s Ruse', 'Eagles\' Peak', 'Horror from the Deep', 'Lunar Diplomacy', 'Throne of Miscellania'],
      other: ['Started Fairytale II - Cure a Queen', 'Started The Giant Dwarf', 'Partial completion of Olaf\'s Quest', 'Defeat each of the Dagannoth Kings', 'Defeat all God Wars Dungeon generals, except Nex'],
    },
  },
  'Kandarin': {
    Easy: {
      skills: { agility: 20, fishing: 16, crafting: 1, slayer: 1, farming: 13 },
      quests: [],
      other: ['Started Elemental Workshop I'],
    },
    Medium: {
      skills: { mining: 30, strength: 22, agility: 36, smithing: 30, herblore: 48, fishing: 46, crafting: 31, ranged: 40, thieving: 47, cooking: 43, magic: 45, fletching: 50, woodcutting: 36, slayer: 1, farming: 26 },
      quests: ['Alfred Grimhand\'s Barcrawl', 'Waterfall Quest'],
      other: ['Started Fairytale II - Cure a Queen', 'Partial completion of Elemental Workshop II'],
    },
    Hard: {
      skills: { attack: 20, mining: 30, strength: 50, agility: 60, smithing: 75, defence: 70, herblore: 48, fishing: 70, ranged: 40, thieving: 53, cooking: 43, prayer: 70, crafting: 31, firemaking: 65, magic: 56, fletching: 70, woodcutting: 60, slayer: 1, farming: 26, construction: 50 },
      notBoostable: ['defence', 'prayer', 'construction'],
      questPoints: 12,
      quests: ['Alfred Grimhand\'s Barcrawl'],
      other: ['Access to Barbarian Fishing, Firemaking, and Smithing', 'Started Desert Treasure I', 'Started Fairytale II - Cure a Queen', 'Partial completion of Elemental Workshop II', 'Completion of the Knight Waves Training Grounds', 'Defeat the Penance Queen and complete Barbarian Assault'],
    },
    Elite: {
      skills: { attack: 20, mining: 60, strength: 50, agility: 60, smithing: 90, defence: 70, herblore: 86, fishing: 76, ranged: 40, thieving: 53, cooking: 80, prayer: 70, crafting: 85, firemaking: 85, magic: 87, fletching: 70, woodcutting: 60, farming: 79, construction: 50 },
      notBoostable: ['mining', 'defence', 'prayer', 'construction'],
      questPoints: 12,
      quests: ['Alfred Grimhand\'s Barcrawl', 'Family Crest', 'Lunar Diplomacy'],
      other: ['Access to Barbarian Fishing, Firemaking, Smithing, and Herblore', 'Started Desert Treasure I', 'Started Fairytale II - Cure a Queen', 'Partial completion of Elemental Workshop II', 'Completion of the Knight Waves Training Grounds', 'Defeat the Penance Queen and acquire level 5 in all Barbarian Assault roles'],
    },
  },
  'Karamja': {
    Easy: {
      skills: { mining: 40, agility: 15 },
      quests: [],
      other: [],
    },
    Medium: {
      skills: { mining: 40, agility: 32, herblore: 3, fishing: 65, cooking: 16, crafting: 20, woodcutting: 50, farming: 27, hunter: 41 },
      questPoints: 32,
      quests: ['The Grand Tree', 'Shilo Village'],
      other: ['Partial completion of Dragon Slayer I', 'Partial completion of Tai Bwo Wannai Trio', 'Reach 100% Tai Bwo Wannai Cleanup favour'],
    },
    Hard: {
      skills: { mining: 52, strength: 50, agility: 53, smithing: 40, herblore: 25, fishing: 65, ranged: 42, thieving: 50, cooking: 53, crafting: 50, fletching: 1, magic: 59, woodcutting: 50, runecrafting: 44, slayer: 50, farming: 27, hunter: 41, combat: 100 },
      questPoints: 107,
      quests: ['The Grand Tree', 'Tai Bwo Wannai Trio'],
      other: ['Partial completion of Legends\' Quest', 'Defeat a Ket-Zek in the TzHaar Fight Cave on the 31st wave', 'Reach 100% Tai Bwo Wannai Cleanup favour'],
    },
    Elite: {
      skills: { mining: 52, strength: 50, agility: 53, smithing: 40, herblore: 87, fishing: 65, ranged: 42, thieving: 50, cooking: 53, crafting: 50, fletching: 1, magic: 59, woodcutting: 50, runecrafting: 91, slayer: 50, farming: 72, hunter: 41, combat: 100 },
      questPoints: 107,
      quests: ['The Grand Tree', 'Tai Bwo Wannai Trio'],
      other: ['Partial completion of Legends\' Quest', 'Completion of the TzHaar Fight Cave', 'Reach 100% Tai Bwo Wannai Cleanup favour'],
    },
  },
  'Kourend & Kebos': {
    Easy: {
      skills: { mining: 15, herblore: 12, fishing: 20, thieving: 25, construction: 25 },
      notBoostable: ['construction'],
      quests: ['Druidic Ritual'],
      other: [],
    },
    Medium: {
      skills: { mining: 42, strength: 16, agility: 49, herblore: 12, fishing: 43, thieving: 25, crafting: 31, firemaking: 50, woodcutting: 50, farming: 45, construction: 30, hunter: 53 },
      quests: ['The Ascent of Arceuus', 'The Depths of Despair', 'The Forsaken Tower', 'The Queen of Thieves', 'Tale of the Righteous'],
      other: ['Started Fairytale II - Cure a Queen', 'Partial completion of Eagles\' Peak'],
    },
    Hard: {
      skills: { mining: 65, strength: 16, agility: 49, smithing: 70, defence: 40, herblore: 31, fishing: 43, thieving: 49, crafting: 61, firemaking: 50, magic: 66, fletching: 25, woodcutting: 60, slayer: 62, farming: 74, construction: 30, hunter: 53, combat: 85 },
      notBoostable: ['crafting'],
      quests: ['The Ascent of Arceuus', 'The Depths of Despair', 'Dream Mentor', 'The Forsaken Tower', 'The Queen of Thieves', 'Tale of the Righteous'],
      other: ['Started Fairytale II - Cure a Queen', 'Partial completion of Eagles\' Peak', 'Defeat a Lizardman Shaman in the Lizardman Temple'],
    },
    Elite: {
      skills: { mining: 65, strength: 16, agility: 49, smithing: 70, defence: 40, herblore: 31, fishing: 82, thieving: 49, cooking: 84, crafting: 61, firemaking: 50, magic: 90, fletching: 40, woodcutting: 90, runecrafting: 77, slayer: 95, farming: 85, construction: 30, hunter: 53, combat: 85 },
      notBoostable: ['crafting'],
      quests: ['The Ascent of Arceuus', 'The Depths of Despair', 'Dream Mentor', 'The Forsaken Tower', 'The Queen of Thieves', 'Tale of the Righteous'],
      other: ['Started Fairytale II - Cure a Queen', 'Partial completion of Eagles\' Peak', 'Completion of the Chambers of Xeric', 'Defeat a Hydra in the Karuulm Slayer Dungeon', 'Defeat a Lizardman Shaman in the Lizardman Temple', 'Defeat Skotizo'],
    },
  },
  'Lumbridge & Draynor': {
    Easy: {
      skills: { mining: 15, fishing: 15, firemaking: 15, woodcutting: 15, runecrafting: 5, slayer: 7 },
      quests: ['Cook\'s Assistant', 'Rune Mysteries'],
      other: [],
    },
    Medium: {
      skills: { strength: 19, mining: 15, agility: 20, smithing: 1, fishing: 30, ranged: 50, thieving: 38, prayer: 1, crafting: 38, firemaking: 15, magic: 31, fletching: 1, woodcutting: 36, runecrafting: 23, slayer: 18, hunter: 42, combat: 70 },
      notBoostable: ['ranged'],
      quests: ['Animal Magnetism', 'Cook\'s Assistant', 'Rune Mysteries'],
      other: ['Started Fairytale II - Cure a Queen'],
    },
    Hard: {
      skills: { mining: 50, strength: 19, agility: 46, smithing: 40, herblore: 25, fishing: 53, ranged: 50, thieving: 53, cooking: 70, prayer: 52, crafting: 70, firemaking: 65, magic: 60, fletching: 10, woodcutting: 57, runecrafting: 59, slayer: 18, farming: 63, hunter: 42, combat: 70 },
      notBoostable: ['ranged', 'prayer'],
      questPoints: 175,
      quests: ['Animal Magnetism', 'Another Slice of H.A.M.', 'Recipe for Disaster', 'Rune Mysteries', 'Tears of Guthix'],
      other: ['Access to the Bones to Peaches spell from the Mage Training Arena', 'Started Fairytale II - Cure a Queen'],
    },
    Elite: {
      skills: { attack: 50, hitpoints: 50, mining: 72, strength: 70, agility: 70, smithing: 88, defence: 65, herblore: 70, fishing: 62, ranged: 70, thieving: 78, cooking: 72, prayer: 52, crafting: 70, firemaking: 75, magic: 75, fletching: 70, woodcutting: 75, runecrafting: 76, slayer: 74, farming: 70, construction: 70, hunter: 70, sailing: 65, combat: 85 },
      notBoostable: ['hitpoints', 'agility', 'defence', 'herblore', 'prayer', 'crafting', 'firemaking', 'magic', 'fletching', 'slayer', 'farming', 'construction', 'hunter', 'sailing'],
      allQuests: true,
      quests: [],
      other: ['Access to the Bones to Peaches spell from the Mage Training Arena'],
    },
  },
  'Morytania': {
    Easy: {
      skills: { cooking: 12, crafting: 15, slayer: 15, farming: 23, combat: 20 },
      quests: ['Nature Spirit'],
      other: [],
    },
    Medium: {
      skills: { mining: 15, ranged: 40, agility: 42, smithing: 50, herblore: 22, fishing: 50, cooking: 40, prayer: 47, crafting: 45, magic: 7, fletching: 5, woodcutting: 45, slayer: 42, farming: 40, hunter: 29, combat: 20 },
      notBoostable: ['ranged', 'agility', 'smithing', 'crafting', 'slayer'],
      quests: ['Cabin Fever', 'Dwarf Cannon', 'Ghosts Ahoy', 'Lair of Tarn Razorlor'],
      other: ['Started In Aid of the Myreque'],
    },
    Hard: {
      skills: { attack: 20, mining: 55, agility: 71, smithing: 50, defence: 70, herblore: 22, fishing: 50, ranged: 40, thieving: 53, cooking: 40, prayer: 70, crafting: 45, firemaking: 50, magic: 66, fletching: 10, woodcutting: 50, slayer: 58, farming: 53, construction: 50, hunter: 29, combat: 20 },
      notBoostable: ['smithing', 'defence', 'ranged', 'thieving', 'prayer', 'crafting'],
      questPoints: 12,
      quests: ['Desert Treasure I', 'Dwarf Cannon', 'Ghosts Ahoy', 'In Aid of the Myreque', 'Lair of Tarn Razorlor'],
      other: ['Started The Great Brain Robbery', 'Completion of the Knight Waves Training Grounds'],
    },
    Elite: {
      skills: { attack: 20, mining: 60, strength: 76, agility: 71, smithing: 50, defence: 70, herblore: 22, fishing: 96, ranged: 40, thieving: 53, cooking: 40, prayer: 70, crafting: 84, firemaking: 80, magic: 83, fletching: 10, woodcutting: 55, slayer: 85, farming: 53, construction: 50, hunter: 29, combat: 20 },
      notBoostable: ['mining', 'smithing', 'defence', 'ranged', 'thieving', 'prayer', 'woodcutting'],
      questPoints: 12,
      quests: ['Desert Treasure I', 'Dwarf Cannon', 'Ghosts Ahoy', 'In Aid of the Myreque', 'Lair of Tarn Razorlor', 'Lunar Diplomacy', 'Shades of Mort\'ton'],
      other: ['Access to Barbarian Fishing', 'Started The Great Brain Robbery', 'Completion of the Knight Waves Training Grounds', 'Open the Barrows chest while wearing a full Barrows set'],
    },
  },
  'Varrock': {
    Easy: {
      skills: { mining: 15, agility: 13, fishing: 20, thieving: 5, crafting: 8, runecrafting: 9 },
      quests: ['Rune Mysteries'],
      other: ['Reach 50 kudos with the Varrock Museum'],
    },
    Medium: {
      skills: { mining: 15, agility: 30, herblore: 10, fishing: 20, thieving: 25, crafting: 36, firemaking: 40, magic: 25, runecrafting: 9, farming: 30, combat: 40 },
      questPoints: 32,
      quests: ['The Dig Site', 'Enlightened Journey', 'Garden of Tranquillity', 'Gertrude\'s Cat', 'Rune Mysteries', 'A Soul\'s Bane', 'Tree Gnome Village'],
      other: ['Own a Jagex Account, or set up the older RuneScape Authenticator', 'Reach 50 kudos with the Varrock Museum'],
    },
    Hard: {
      skills: { mining: 15, agility: 51, herblore: 10, smithing: 20, fishing: 20, ranged: 40, thieving: 53, prayer: 52, crafting: 36, firemaking: 60, magic: 54, fletching: 10, woodcutting: 60, runecrafting: 9, farming: 68, construction: 50, hunter: 66, combat: 40 },
      notBoostable: ['hunter'],
      questPoints: 32,
      quests: ['Desert Treasure I', 'Enlightened Journey', 'Garden of Tranquillity', 'Gertrude\'s Cat', 'Rune Mysteries', 'A Soul\'s Bane', 'Tree Gnome Village'],
      other: ['Own a Jagex Account, or set up the older RuneScape Authenticator', 'Reach 153 kudos with the Varrock Museum'],
    },
    Elite: {
      skills: { mining: 60, agility: 51, smithing: 89, defence: 40, herblore: 90, fishing: 20, ranged: 40, thieving: 53, cooking: 95, prayer: 52, crafting: 61, firemaking: 60, magic: 86, fletching: 81, woodcutting: 60, runecrafting: 78, farming: 68, construction: 50, hunter: 66, combat: 40 },
      questPoints: 32,
      quests: ['Desert Treasure I', 'Dream Mentor', 'Enlightened Journey', 'Garden of Tranquillity', 'Gertrude\'s Cat', 'A Soul\'s Bane', 'Tree Gnome Village'],
      other: ['Own a Jagex Account, or set up the older RuneScape Authenticator', 'Reach 153 kudos with the Varrock Museum'],
    },
  },
  'Western Provinces': {
    Easy: {
      skills: { mining: 15, ranged: 30, cooking: 30, fletching: 20, hunter: 9, combat: 40 },
      notBoostable: ['ranged'],
      quests: ['Big Chompy Bird Hunting', 'Rune Mysteries'],
      other: ['Reach 30 chompy or jubbly bird kills'],
    },
    Medium: {
      skills: { mining: 40, agility: 37, smithing: 30, herblore: 18, fishing: 46, ranged: 30, cooking: 42, crafting: 25, firemaking: 35, magic: 46, fletching: 20, woodcutting: 35, construction: 5, hunter: 31, combat: 70 },
      notBoostable: ['ranged'],
      quests: ['Big Chompy Bird Hunting', 'Eagles\' Peak', 'The Eyes of Glouphrie'],
      other: ['Partial completion of Monkey Madness I', 'Partial completion of One Small Favour', 'Reach 125 chompy or jubbly bird kills'],
    },
    Hard: {
      skills: { mining: 70, agility: 56, smithing: 45, herblore: 18, fishing: 62, ranged: 70, thieving: 75, cooking: 70, crafting: 40, firemaking: 50, magic: 66, fletching: 20, woodcutting: 50, farming: 68, construction: 65, hunter: 69, combat: 100 },
      notBoostable: ['ranged'],
      questPoints: 100,
      quests: ['Eagles\' Peak', 'The Eyes of Glouphrie', 'Recipe for Disaster/King Awowogei', 'Swan Song'],
      other: ['Started Mourning\'s End Part I', 'Defeat Zulrah', 'Reach 300 chompy or jubbly bird kills'],
    },
    Elite: {
      skills: { attack: 42, hitpoints: 42, mining: 70, strength: 42, agility: 85, smithing: 45, defence: 42, herblore: 18, fishing: 62, ranged: 70, thieving: 85, cooking: 70, prayer: 22, crafting: 40, firemaking: 50, magic: 66, fletching: 85, woodcutting: 50, slayer: 93, farming: 75, construction: 65, hunter: 69, combat: 100 },
      notBoostable: ['ranged', 'slayer'],
      questPoints: 100,
      quests: ['Eagles\' Peak', 'The Eyes of Glouphrie', 'Recipe for Disaster/King Awowogei', 'Swan Song'],
      other: ['Started Mourning\'s End Part I', 'Defeat the Thermonuclear smoke devil', 'Defeat Zulrah', 'Reach 1,000 chompy or jubbly bird kills', 'Acquire and wear any complete void set'],
    },
  },
  'Wilderness': {
    Easy: {
      skills: { mining: 15, agility: 15, magic: 21 },
      quests: ['Enter the Abyss'],
      other: [],
    },
    Medium: {
      skills: { mining: 55, strength: 1, agility: 52, smithing: 50, magic: 60, woodcutting: 61, slayer: 50 },
      notBoostable: ['woodcutting'],
      quests: ['Enter the Abyss'],
      other: ['Access to the Wilderness God Wars Dungeon', 'Partial completion of Between a Rock...'],
    },
    Hard: {
      skills: { mining: 55, agility: 64, smithing: 75, fishing: 53, magic: 66, woodcutting: 61, slayer: 68, hunter: 67 },
      notBoostable: ['woodcutting'],
      quests: ['Death Plateau', 'Enter the Abyss', 'Mage Arena I'],
      other: ['Access to at least one of the three god spells', 'Access to the Wilderness God Wars Dungeon', 'Partial completion of Between a Rock...', 'Defeat the Chaos elemental', 'Defeat the Crazy archaeologist, Chaos fanatic, and Scorpia'],
    },
    Elite: {
      skills: { mining: 85, agility: 64, smithing: 90, herblore: 10, fishing: 85, ranged: 40, thieving: 84, cooking: 90, firemaking: 75, magic: 96, fletching: 10, woodcutting: 75, slayer: 83, hunter: 67 },
      quests: ['Death Plateau', 'Desert Treasure I', 'Enter the Abyss', 'Mage Arena I'],
      other: ['Access to at least one of the three god spells', 'Access to the Wilderness God Wars Dungeon', 'Partial completion of Between a Rock...', 'Defeat Callisto/Artio, Venenatis/Spindel, and Vet\'ion/Calvar\'ion', 'Defeat the Chaos elemental', 'Defeat the Crazy archaeologist, Chaos fanatic, and Scorpia'],
    },
  },
};
