/**
 * Sample payloads used by `npm run start` so the interface can be designed and
 * reviewed in a normal browser. This module is only referenced from a
 * `!import.meta.env.PROD` branch and is dropped from the production bundle.
 */

import Locales from './shared/interfaces/locales';
import { CustomizationConfig, TattooList } from './components/Appearance/interfaces';

export const DEV_CONFIG: CustomizationConfig = {
  ped: true,
  headBlend: true,
  faceFeatures: true,
  headOverlays: true,
  components: true,
  componentConfig: {
    masks: true,
    upperBody: true,
    lowerBody: true,
    bags: true,
    shoes: true,
    scarfAndChains: true,
    shirts: true,
    bodyArmor: true,
    decals: true,
    jackets: true,
  },
  props: true,
  propConfig: {
    hats: true,
    glasses: true,
    ear: true,
    watches: true,
    bracelets: true,
  },
  tattoos: true,
  enableExit: true,
  hasTracker: false,
  automaticFade: true,
};

const tattoo = (zone: string, index: number) => ({
  name: `${zone}_00${index}`,
  label: `Tattoo ${index}`,
  hashMale: `MP_${zone}_M_00${index}`,
  hashFemale: `MP_${zone}_F_00${index}`,
  zone,
  collection: 'mpbeach_overlays',
  opacity: 1,
});

export const DEV_TATTOOS: TattooList = ['ZONE_TORSO', 'ZONE_HEAD', 'ZONE_LEFT_ARM', 'ZONE_RIGHT_ARM'].reduce(
  (items, zone) => ({ ...items, [zone]: [1, 2, 3, 4, 5].map(index => tattoo(zone, index)) }),
  {} as TattooList,
);

export const DEV_LOCALES: Locales = {
  modal: {
    save: { title: 'Save customization', description: 'You will remain ugly' },
    exit: { title: 'Exit customization', description: 'No changes will be saved' },
    accept: 'Yes',
    decline: 'No',
  },
  ped: { title: 'Ped', model: 'Model' },
  headBlend: {
    title: 'Inheritance',
    shape: { title: 'Face', firstOption: 'Father', secondOption: 'Mother', mix: 'Mix' },
    skin: { title: 'Skin', firstOption: 'Father', secondOption: 'Mother', mix: 'Mix' },
    race: { title: 'Race', shape: 'Shape', skin: 'Skin', mix: 'Mix' },
  },
  faceFeatures: {
    title: 'Face Features',
    nose: {
      title: 'Nose',
      width: 'Width',
      height: 'Height',
      size: 'Size',
      boneHeight: 'Bone height',
      boneTwist: 'Bone twist',
      peakHeight: 'Peak height',
    },
    eyebrows: { title: 'Eyebrows', height: 'Height', depth: 'Depth' },
    cheeks: { title: 'Cheeks', boneHeight: 'Bone height', boneWidth: 'Bone width', width: 'Width' },
    eyesAndMouth: { title: 'Eyes and Mouth', eyesOpening: 'Eyes opening', lipsThickness: 'Lip thickness' },
    jaw: { title: 'Jaw', width: 'Width', size: 'Size' },
    chin: { title: 'Chin', lowering: 'Lowering', length: 'Length', size: 'Size', hole: 'Hole size' },
    neck: { title: 'Neck', thickness: 'Thickness' },
  },
  headOverlays: {
    title: 'Appearance',
    hair: { title: 'Hair', style: 'Style', color: 'Color', highlight: 'Highlight', texture: 'Texture', fade: 'Fade' },
    opacity: 'Opacity',
    style: 'Style',
    color: 'Color',
    secondColor: 'Secondary Color',
    blemishes: 'Blemishes',
    beard: 'Beard',
    eyebrows: 'Eyebrows',
    ageing: 'Ageing',
    makeUp: 'Make up',
    blush: 'Blush',
    complexion: 'Complexion',
    sunDamage: 'Sun damage',
    lipstick: 'Lipstick',
    moleAndFreckles: 'Mole and Freckles',
    chestHair: 'Chest hair',
    bodyBlemishes: 'Body blemishes',
    eyeColor: 'Eye color',
  },
  components: {
    title: 'Clothes',
    drawable: 'Drawable',
    texture: 'Texture',
    mask: 'Mask',
    upperBody: 'Hands',
    lowerBody: 'Legs',
    bags: 'Bags and parachute',
    shoes: 'Shoes',
    scarfAndChains: 'Scarf and chains',
    shirt: 'Shirt',
    bodyArmor: 'Body armor',
    decals: 'Decals',
    jackets: 'Jackets',
    head: 'Head',
  },
  props: {
    title: 'Props',
    drawable: 'Drawable',
    texture: 'Texture',
    hats: 'Hats and helmets',
    glasses: 'Glasses',
    ear: 'Ear',
    watches: 'Watches',
    bracelets: 'Bracelets',
  },
  tattoos: {
    title: 'Tattoos',
    items: {
      ZONE_TORSO: 'Torso',
      ZONE_HEAD: 'Head',
      ZONE_LEFT_ARM: 'Left arm',
      ZONE_RIGHT_ARM: 'Right arm',
      ZONE_LEFT_LEG: 'Left leg',
      ZONE_RIGHT_LEG: 'Right leg',
    },
    apply: 'Apply',
    delete: 'Remove',
    deleteAll: 'Remove all Tattoos',
    opacity: 'Opacity',
  },
};
