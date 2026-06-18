import type { Character, CharacterClass } from '../types/character';
import { SKILLS } from '../data/skills';
import { CLASS_DATA, type ClassDef } from '../data/classAbilities';
import { SPECIES } from '../data/species';
import { BACKGROUNDS } from '../data/backgrounds';
import { computeStandardAttributes, computeRandomAttributes } from './attributes';
import { formatBackgroundNotes } from './background';
import type { WizardDraft } from '../types/wizard';
import { getMaxHp } from './derivedStats';

export function initSkills(): Record<string, number> {
  const skills: Record<string, number> = {};
  for (const skill of SKILLS) skills[skill.id] = 0;
  return skills;
}

export function defaultEquipment(): Character['equipment'] {
  return {
    jumpsuit: null,
    helmet: null,
    special: null,
    weapon: null,
    shieldGenerator: null,
    packSlots: 4,
    beltSlots: 2,
  };
}

export function mapStartingAbilities(classDef: ClassDef): Character['abilities'] {
  return classDef.fixedStartingAbilities.map((a) => ({
    id: crypto.randomUUID(),
    name: a.name,
    description: a.description,
    level: 1,
    isStarting: true,
  }));
}

export function createBlankCharacter(): Character {
  return {
    id: crypto.randomUUID(),
    name: '',
    species: 'Terran',
    class: 'Operative',
    level: 1,
    attributes: { str: 0, agl: 0, mnd: 0, vig: 0 },
    currentHp: 1,
    currentShieldCharges: 0,
    currentGrit: 0,
    gritCapReduction: 0,
    activeStatusEffects: [],
    resistances: [],
    equipment: defaultEquipment(),
    packItems: [],
    toolbeltItems: [],
    skills: initSkills(),
    signatureMechanic: { name: '', description: '' },
    abilities: [],
    classResourceName: '',
    classResourceMax: 0,
    classResourceCurrent: 0,
    wounds: [],
    credits: 0,
    notes: '',
    traits: [],
    background: '',
  };
}

export function buildCharacterFromWizard(d: WizardDraft): Character {
  const cls = d.class!;
  const species = d.species!;
  const classDef = CLASS_DATA[cls];
  const speciesData = SPECIES[species];

  let attrs = d.attributes;
  if (d.attributeMethod === 'standard') {
    attrs = computeStandardAttributes(d.standardHighAttr, d.standardBumpAttr);
  } else if (d.attributeMethod === 'random' && d.randomRolls) {
    attrs = computeRandomAttributes(d.randomRolls);
  }

  const bgDef = BACKGROUNDS.find((b) => b.name === d.background);
  const notes = bgDef ? formatBackgroundNotes(bgDef) : '';

  const character: Character = {
    id: crypto.randomUUID(),
    name: d.name.trim(),
    species,
    class: cls,
    level: 1,
    attributes: { ...attrs },
    currentHp: 0,
    currentShieldCharges: 0,
    currentGrit: 0,
    gritCapReduction: 0,
    activeStatusEffects: [],
    resistances: [...speciesData.autoResistances],
    equipment: defaultEquipment(),
    packItems: [],
    toolbeltItems: [],
    skills: { ...d.skills },
    signatureMechanic: { ...classDef.signatureMechanic },
    abilities: mapStartingAbilities(classDef),
    classResourceName: classDef.classResourceName,
    classResourceMax: classDef.classResourceMax,
    classResourceCurrent: classDef.classResourceMax,
    wounds: [],
    credits: d.startingCredits,
    notes,
    traits: [...d.traits],
    background: d.background,
  };

  character.currentHp = getMaxHp(character);
  return character;
}

export function classStartingFields(cls: CharacterClass): Pick<
  Character,
  'class' | 'signatureMechanic' | 'classResourceName' | 'classResourceMax' | 'classResourceCurrent' | 'abilities'
> {
  const def = CLASS_DATA[cls];
  return {
    class: cls,
    signatureMechanic: { ...def.signatureMechanic },
    classResourceName: def.classResourceName,
    classResourceMax: def.classResourceMax,
    classResourceCurrent: def.classResourceMax,
    abilities: mapStartingAbilities(def),
  };
}
