/** Names of the places and problem props that content can refer to. */

export const PLACE_IDS = ['reception', 'guestRoom', 'bathroom', 'bar', 'kitchen', 'gate', 'spa'] as const
export type PlaceId = (typeof PLACE_IDS)[number]

export const PROP_IDS = [
  'towel',
  'bottle',
  'stain',
  'litter',
  'spill',
  'boxes',
  'hair',
  'meat',
  'cup',
  'tissue',
  'sock',
  'smudge',
] as const
export type PropId = (typeof PROP_IDS)[number]
