export interface BackgroundDef {
  id: string;
  name: string;
  skillId: string;
  description: string;
  narrativeHook: string;
}

export const BACKGROUNDS: BackgroundDef[] = [
  {
    id: 'freight-pilot',
    name: 'Freight Pilot',
    skillId: 'piloting',
    description: "You've logged thousands of hours hauling cargo between systems.",
    narrativeHook: 'You have a contact at a shipping company or transit authority who can provide route information, manifests, or passage at reduced cost.',
  },
  {
    id: 'station-mechanic',
    name: 'Station Mechanic',
    skillId: 'engineering',
    description: 'You kept the lights on and the air flowing at a station or outpost.',
    narrativeHook: 'You have a contact at a repair dock who can source parts or perform maintenance at a discount, and who occasionally asks you to fix things off the books.',
  },
  {
    id: 'field-medic',
    name: 'Field Medic',
    skillId: 'medicine',
    description: "You've patched people up in bad places under rough conditions.",
    narrativeHook: 'You have a contact at a medical facility who can treat serious wounds, though they may have questions about why you left the profession.',
  },
  {
    id: 'corporate-agent',
    name: 'Corporate Agent',
    skillId: 'decorum',
    description: 'You worked for one of the major corporations in some official capacity.',
    narrativeHook: 'You have a former colleague still on the inside who can provide information or access, but your former employer may come calling with obligations of their own.',
  },
  {
    id: 'smuggler',
    name: 'Smuggler',
    skillId: 'streetwise',
    description: 'You earned a living getting goods to places they needed to go without attracting attention.',
    narrativeHook: 'You know a fence who can move contraband or source hard-to-find items, but you still owe them for a job that went sideways.',
  },
  {
    id: 'bounty-hunter',
    name: 'Bounty Hunter',
    skillId: 'tracking',
    description: 'You hunted people for pay.',
    narrativeHook: 'You have a contact who feeds you leads on bounties and missing persons, but some of your former targets haven\'t forgotten you.',
  },
  {
    id: 'military-veteran',
    name: 'Military Veteran',
    skillId: 'athletics',
    description: 'You served in a military or mercenary organization.',
    narrativeHook: 'You have former comrades who may offer support, intel, or shelter, but the circumstances of your discharge follow you wherever you go.',
  },
  {
    id: 'lab-researcher',
    name: 'Lab Researcher',
    skillId: 'biology',
    description: 'You worked in a research facility studying xenobiology, alien ecosystems, or experimental medicine.',
    narrativeHook: 'You have a former colleague who can analyze samples or consult on scientific problems, but your former institution may want some of its sensitive data back.',
  },
  {
    id: 'underground-hacker',
    name: 'Underground Hacker',
    skillId: 'hacking',
    description: 'You operated in the digital underground, cracking systems and trading secrets.',
    narrativeHook: "You maintain a digital alias that grants access to information networks, but has left you a target for those you've crossed on the net.",
  },
  {
    id: 'dock-worker',
    name: 'Dock Worker',
    skillId: 'brawn',
    description: 'You loaded cargo, built infrastructure, or did the heavy lifting that keeps stations running.',
    narrativeHook: 'You have connections among the working class at most major ports — the people who know who comes, who goes, and what moves through the docks.',
  },
  {
    id: 'grifter',
    name: 'Grifter',
    skillId: 'wit',
    description: "You made a living convincing people of things that weren't true.",
    narrativeHook: 'You have an old accomplice who can help set up a scheme and an old mark with a long memory.',
  },
  {
    id: 'frontier-scout',
    name: 'Frontier Scout',
    skillId: 'navigation',
    description: 'You charted routes, surveyed worlds, and mapped the spaces between.',
    narrativeHook: 'You know of an uncharted lane or location that could be valuable, though you never learned exactly what dangers might lurk there.',
  },
];
