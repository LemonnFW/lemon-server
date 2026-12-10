import {
  FaUserAlt,
  FaDna,
  FaSlidersH,
  FaPaintBrush,
  FaTshirt,
  FaGlasses,
  FaPalette,
  FaMask,
  FaHatCowboy,
  FaShoePrints,
  FaShoppingBag,
  FaShieldAlt,
  FaStar,
  FaLink,
  FaHandPaper,
  FaEye,
  FaHeadphones,
  FaClock,
  FaRing,
  FaSmile,
} from 'react-icons/fa';
import { GiHairStrands, GiBeard, GiLips } from 'react-icons/gi';

import Locales from '../../../shared/interfaces/locales';
import {
  AppearanceSettings,
  CustomizationConfig,
  PedAppearance,
  PedFaceFeatures,
  PedHeadBlend,
  PedHeadOverlays,
  Tattoo,
} from '../interfaces';
import { Control, Slot, SlotGroup, Tab, describe } from './controls';

export interface TabHandlers {
  handleModelChange: (value: string) => void;
  handleHeadBlendChange: (key: keyof PedHeadBlend, value: number) => void;
  handleFaceFeatureChange: (key: keyof PedFaceFeatures, value: number) => void;
  handleHairChange: (key: 'style' | 'color' | 'highlight' | 'texture', value: number) => void;
  handleChangeFade: (value: number) => void;
  handleHeadOverlayChange: (key: keyof PedHeadOverlays, option: 'style' | 'opacity' | 'color' | 'secondColor', value: number) => void;
  handleEyeColorChange: (value: number) => void;
  handleComponentDrawableChange: (componentId: number, drawable: number) => void;
  handleComponentTextureChange: (componentId: number, texture: number) => void;
  handlePropDrawableChange: (propId: number, drawable: number) => void;
  handlePropTextureChange: (propId: number, texture: number) => void;
  handleApplyTattoo: (tattoo: Tattoo, opacity: number) => void;
  handlePreviewTattoo: (tattoo: Tattoo, opacity: number) => void;
  handleDeleteTattoo: (tattoo: Tattoo) => void;
}

/** Which tattoo is highlighted per zone lives in the UI, not on the ped. */
export interface TattooState {
  selection: Record<string, number>;
  opacity: Record<string, number>;
  selectTattoo: (zone: string, index: number) => void;
  setOpacity: (zone: string, value: number) => void;
}

interface BuildArgs {
  locales: Locales;
  config: CustomizationConfig;
  settings: AppearanceSettings;
  data: PedAppearance;
  storedData: PedAppearance;
  isPedFreemodeModel: boolean;
  handlers: TabHandlers;
  tattooState: TattooState;
}

/** The list row shows what a slot is currently set to rather than filler copy. */
const summarize = (controls: Control[]): string =>
  controls
    .slice(0, 3)
    .map(control => describe(control, control.value).label)
    .join('  ·  ');

const slot = (
  id: string,
  label: string,
  icon: JSX.Element,
  controls: Control[],
  action?: Slot['action'],
): Slot => ({
  id,
  label,
  icon,
  controls,
  action,
  description: summarize(controls),
});

export const buildTabs = ({
  locales,
  config,
  settings,
  data,
  storedData,
  isPedFreemodeModel,
  handlers,
  tattooState,
}: BuildArgs): Tab[] => {
  const tabs: Tab[] = [];

  /* ------------------------------------------------------------- identity */

  const identityGroups: SlotGroup[] = [];

  if (config.ped) {
    const models = settings.ped.model.items;

    identityGroups.push({
      id: 'ped',
      label: locales.ped.title,
      slots: [
        slot('ped-model', locales.ped.model, <FaUserAlt />, [
          {
            id: 'model',
            label: locales.ped.model,
            kind: 'select',
            value: Math.max(0, models.indexOf(data.model)),
            savedValue: Math.max(0, models.indexOf(storedData.model)),
            min: 0,
            max: Math.max(0, models.length - 1),
            step: 1,
            options: models,
            onChange: index => handlers.handleModelChange(models[index]),
          },
        ]),
      ],
    });
  }

  if (isPedFreemodeModel && config.headBlend) {
    const blend = (key: keyof PedHeadBlend, label: string, kind: 'number' | 'range'): Control => {
      const bounds = settings.headBlend[key] as { min: number; max: number; factor?: number };

      return {
        id: `blend-${key}`,
        label,
        kind,
        value: data.headBlend[key],
        savedValue: storedData.headBlend[key],
        min: bounds.min,
        max: bounds.max,
        step: kind === 'range' ? bounds.factor ?? 0.1 : 1,
        onChange: value => handlers.handleHeadBlendChange(key, value),
      };
    };

    identityGroups.push({
      id: 'headBlend',
      label: locales.headBlend.title,
      slots: [
        slot('blend-shape', locales.headBlend.shape.title, <FaDna />, [
          blend('shapeFirst', locales.headBlend.shape.firstOption, 'number'),
          blend('shapeSecond', locales.headBlend.shape.secondOption, 'number'),
          blend('shapeMix', locales.headBlend.shape.mix, 'range'),
        ]),
        slot('blend-skin', locales.headBlend.skin.title, <FaDna />, [
          blend('skinFirst', locales.headBlend.skin.firstOption, 'number'),
          blend('skinSecond', locales.headBlend.skin.secondOption, 'number'),
          blend('skinMix', locales.headBlend.skin.mix, 'range'),
        ]),
        slot('blend-race', locales.headBlend.race.title, <FaDna />, [
          blend('shapeThird', locales.headBlend.race.shape, 'number'),
          blend('skinThird', locales.headBlend.race.skin, 'number'),
          blend('thirdMix', locales.headBlend.race.mix, 'range'),
        ]),
      ],
    });
  }

  if (isPedFreemodeModel && config.faceFeatures) {
    const feature = (key: keyof PedFaceFeatures, label: string): Control => ({
      id: `face-${key}`,
      label,
      kind: 'range',
      value: data.faceFeatures[key],
      savedValue: storedData.faceFeatures[key],
      min: settings.faceFeatures[key].min,
      max: settings.faceFeatures[key].max,
      step: settings.faceFeatures[key].factor,
      onChange: value => handlers.handleFaceFeatureChange(key, value),
    });

    const face = locales.faceFeatures;

    identityGroups.push({
      id: 'faceFeatures',
      label: face.title,
      slots: [
        slot('face-nose', face.nose.title, <FaSlidersH />, [
          feature('noseWidth', face.nose.width),
          feature('nosePeakHigh', face.nose.height),
          feature('nosePeakSize', face.nose.size),
          feature('noseBoneHigh', face.nose.boneHeight),
          feature('nosePeakLowering', face.nose.peakHeight),
          feature('noseBoneTwist', face.nose.boneTwist),
        ]),
        slot('face-eyebrows', face.eyebrows.title, <FaSlidersH />, [
          feature('eyeBrownHigh', face.eyebrows.height),
          feature('eyeBrownForward', face.eyebrows.depth),
        ]),
        slot('face-cheeks', face.cheeks.title, <FaSlidersH />, [
          feature('cheeksBoneHigh', face.cheeks.boneHeight),
          feature('cheeksBoneWidth', face.cheeks.boneWidth),
          feature('cheeksWidth', face.cheeks.width),
        ]),
        slot('face-eyes', face.eyesAndMouth.title, <FaSlidersH />, [
          feature('eyesOpening', face.eyesAndMouth.eyesOpening),
          feature('lipsThickness', face.eyesAndMouth.lipsThickness),
        ]),
        slot('face-jaw', face.jaw.title, <FaSlidersH />, [
          feature('jawBoneWidth', face.jaw.width),
          feature('jawBoneBackSize', face.jaw.size),
        ]),
        slot('face-chin', face.chin.title, <FaSlidersH />, [
          feature('chinBoneLowering', face.chin.lowering),
          feature('chinBoneLenght', face.chin.length),
          feature('chinBoneSize', face.chin.size),
          feature('chinHole', face.chin.hole),
        ]),
        slot('face-neck', face.neck.title, <FaSlidersH />, [feature('neckThickness', face.neck.thickness)]),
      ],
    });
  }

  if (identityGroups.length > 0) {
    tabs.push({ id: 'identity', label: locales.ped.title, icon: <FaUserAlt />, groups: identityGroups });
  }

  /* ----------------------------------------------------------- appearance */

  if (config.headOverlays) {
    const overlays = locales.headOverlays;
    const appearanceGroups: SlotGroup[] = [];

    const hairControls: Control[] = [
      {
        id: 'hair-style',
        label: overlays.hair.style,
        kind: 'number',
        value: data.hair.style,
        savedValue: storedData.hair.style,
        min: settings.hair.style.min,
        max: settings.hair.style.max,
        step: 1,
        blacklist: settings.hair.blacklist.drawables,
        onChange: value => handlers.handleHairChange('style', value),
      },
      {
        id: 'hair-texture',
        label: overlays.hair.texture,
        kind: 'number',
        value: data.hair.texture,
        savedValue: storedData.hair.texture,
        min: settings.hair.texture.min,
        max: settings.hair.texture.max,
        step: 1,
        blacklist: settings.hair.blacklist.textures,
        onChange: value => handlers.handleHairChange('texture', value),
      },
    ];

    if (isPedFreemodeModel) {
      const fades = settings.tattoos?.items?.ZONE_HAIR ?? [];

      if (!config.automaticFade && fades.length > 0) {
        const fadeIndex = (tattoo: Tattoo | undefined) => {
          const index = fades.findIndex(entry => entry.name === tattoo?.name);
          return index >= 0 ? index : 0;
        };

        hairControls.push({
          id: 'hair-fade',
          label: overlays.hair.fade,
          kind: 'number',
          value: fadeIndex(data.tattoos?.ZONE_HAIR?.[0]),
          savedValue: fadeIndex(storedData.tattoos?.ZONE_HAIR?.[0]),
          min: 0,
          max: fades.length - 1,
          step: 1,
          onChange: value => handlers.handleChangeFade(value),
        });
      }

      hairControls.push(
        {
          id: 'hair-color',
          label: overlays.hair.color,
          kind: 'color',
          value: data.hair.color,
          savedValue: storedData.hair.color,
          min: 0,
          max: Math.max(0, (settings.hair.color.items?.length ?? 1) - 1),
          step: 1,
          colors: settings.hair.color.items,
          onChange: value => handlers.handleHairChange('color', value),
        },
        {
          id: 'hair-highlight',
          label: overlays.hair.highlight,
          kind: 'color',
          value: data.hair.highlight,
          savedValue: storedData.hair.highlight,
          min: 0,
          max: Math.max(0, (settings.hair.highlight.items?.length ?? 1) - 1),
          step: 1,
          colors: settings.hair.highlight.items,
          onChange: value => handlers.handleHairChange('highlight', value),
        },
      );
    }

    appearanceGroups.push({
      id: 'hair',
      label: overlays.hair.title,
      slots: [slot('hair', overlays.hair.title, <GiHairStrands />, hairControls)],
    });

    if (isPedFreemodeModel) {
      const overlaySlot = (
        key: keyof PedHeadOverlays,
        label: string,
        icon: JSX.Element,
        options: { color?: boolean; secondColor?: boolean } = {},
      ): Slot => {
        const bounds = settings.headOverlays[key];
        const controls: Control[] = [
          {
            id: `${key}-style`,
            label: overlays.style,
            kind: 'number',
            value: data.headOverlays[key].style,
            savedValue: storedData.headOverlays[key].style,
            min: bounds.style.min,
            max: bounds.style.max,
            step: 1,
            onChange: value => handlers.handleHeadOverlayChange(key, 'style', value),
          },
          {
            id: `${key}-opacity`,
            label: overlays.opacity,
            kind: 'range',
            value: data.headOverlays[key].opacity,
            savedValue: storedData.headOverlays[key].opacity,
            min: bounds.opacity.min,
            max: bounds.opacity.max,
            step: bounds.opacity.factor,
            onChange: value => handlers.handleHeadOverlayChange(key, 'opacity', value),
          },
        ];

        if (options.color && bounds.color?.items) {
          controls.push({
            id: `${key}-color`,
            label: overlays.color,
            kind: 'color',
            value: data.headOverlays[key].color ?? 0,
            savedValue: storedData.headOverlays[key].color,
            min: 0,
            max: Math.max(0, bounds.color.items.length - 1),
            step: 1,
            colors: bounds.color.items,
            onChange: value => handlers.handleHeadOverlayChange(key, 'color', value),
          });
        }

        if (options.secondColor && bounds.color?.items) {
          controls.push({
            id: `${key}-secondColor`,
            label: overlays.secondColor,
            kind: 'color',
            value: data.headOverlays[key].secondColor ?? 0,
            savedValue: storedData.headOverlays[key].secondColor,
            min: 0,
            max: Math.max(0, bounds.color.items.length - 1),
            step: 1,
            colors: bounds.color.items,
            onChange: value => handlers.handleHeadOverlayChange(key, 'secondColor', value),
          });
        }

        return slot(`overlay-${key}`, label, icon, controls);
      };

      appearanceGroups.push({
        id: 'face',
        label: overlays.title,
        slots: [
          overlaySlot('eyebrows', overlays.eyebrows, <FaSlidersH />, { color: true }),
          {
            ...slot('eye-color', overlays.eyeColor, <FaEye />, [
              {
                id: 'eyeColor',
                label: overlays.style,
                kind: 'number',
                value: data.eyeColor,
                savedValue: storedData.eyeColor,
                min: settings.eyeColor.min,
                max: settings.eyeColor.max,
                step: 1,
                onChange: value => handlers.handleEyeColorChange(value),
              },
            ]),
          },
          overlaySlot('beard', overlays.beard, <GiBeard />, { color: true }),
          overlaySlot('makeUp', overlays.makeUp, <FaPaintBrush />, { color: true, secondColor: true }),
          overlaySlot('blush', overlays.blush, <FaSmile />, { color: true }),
          overlaySlot('lipstick', overlays.lipstick, <GiLips />, { color: true }),
          overlaySlot('chestHair', overlays.chestHair, <GiHairStrands />, { color: true }),
          overlaySlot('blemishes', overlays.blemishes, <FaStar />),
          overlaySlot('ageing', overlays.ageing, <FaStar />),
          overlaySlot('complexion', overlays.complexion, <FaStar />),
          overlaySlot('sunDamage', overlays.sunDamage, <FaStar />),
          overlaySlot('moleAndFreckles', overlays.moleAndFreckles, <FaStar />),
          overlaySlot('bodyBlemishes', overlays.bodyBlemishes, <FaStar />),
        ],
      });
    }

    tabs.push({
      id: 'appearance',
      label: overlays.title,
      icon: <FaPaintBrush />,
      groups: appearanceGroups,
    });
  }

  /* ------------------------------------------------------------- clothing */

  const clothingGroups: SlotGroup[] = [];

  if (config.components) {
    const byId = (id: number) => settings.components.find(entry => entry.component_id === id);
    const dataById = (id: number) => data.components.find(entry => entry.component_id === id);
    const storedById = (id: number) => storedData.components.find(entry => entry.component_id === id);

    const componentSlot = (id: number, label: string, icon: JSX.Element): Slot | null => {
      const bounds = byId(id);
      const current = dataById(id);
      const stored = storedById(id);

      if (!bounds || !current) return null;

      return slot(`component-${id}`, label, icon, [
        {
          id: `component-${id}-drawable`,
          label: locales.components.drawable,
          kind: 'number',
          value: current.drawable,
          savedValue: stored?.drawable,
          min: bounds.drawable.min,
          max: bounds.drawable.max,
          step: 1,
          blacklist: bounds.blacklist.drawables,
          onChange: value => handlers.handleComponentDrawableChange(id, value),
        },
        {
          id: `component-${id}-texture`,
          label: locales.components.texture,
          kind: 'number',
          value: current.texture,
          savedValue: stored?.texture,
          min: bounds.texture.min,
          max: bounds.texture.max,
          step: 1,
          blacklist: bounds.blacklist.textures,
          onChange: value => handlers.handleComponentTextureChange(id, value),
        },
      ]);
    };

    const components = locales.components;
    const wanted: [boolean, number, string, JSX.Element][] = [
      [!isPedFreemodeModel, 0, components.head, <FaUserAlt />],
      [config.componentConfig.masks, 1, components.mask, <FaMask />],
      [config.componentConfig.jackets, 11, components.jackets, <FaTshirt />],
      [config.componentConfig.shirts, 8, components.shirt, <FaTshirt />],
      [config.componentConfig.upperBody, 3, components.upperBody, <FaHandPaper />],
      [config.componentConfig.lowerBody, 4, components.lowerBody, <FaShoePrints />],
      [config.componentConfig.shoes, 6, components.shoes, <FaShoePrints />],
      [config.componentConfig.bags, 5, components.bags, <FaShoppingBag />],
      [config.componentConfig.bodyArmor, 9, components.bodyArmor, <FaShieldAlt />],
      [config.componentConfig.decals, 10, components.decals, <FaStar />],
      [config.componentConfig.scarfAndChains && !config.hasTracker, 7, components.scarfAndChains, <FaLink />],
    ];

    const slots = wanted
      .filter(([enabled]) => enabled)
      .map(([, id, label, icon]) => componentSlot(id, label, icon))
      .filter((entry): entry is Slot => entry !== null);

    if (slots.length > 0) clothingGroups.push({ id: 'components', label: components.title, slots });
  }

  if (config.props) {
    const byId = (id: number) => settings.props.find(entry => entry.prop_id === id);
    const dataById = (id: number) => data.props.find(entry => entry.prop_id === id);
    const storedById = (id: number) => storedData.props.find(entry => entry.prop_id === id);

    const propSlot = (id: number, label: string, icon: JSX.Element): Slot | null => {
      const bounds = byId(id);
      const current = dataById(id);
      const stored = storedById(id);

      if (!bounds || !current) return null;

      return slot(`prop-${id}`, label, icon, [
        {
          id: `prop-${id}-drawable`,
          label: locales.props.drawable,
          kind: 'number',
          value: current.drawable,
          savedValue: stored?.drawable,
          min: bounds.drawable.min,
          max: bounds.drawable.max,
          step: 1,
          blacklist: bounds.blacklist.drawables,
          onChange: value => handlers.handlePropDrawableChange(id, value),
        },
        {
          id: `prop-${id}-texture`,
          label: locales.props.texture,
          kind: 'number',
          value: current.texture,
          savedValue: stored?.texture,
          min: bounds.texture.min,
          max: bounds.texture.max,
          step: 1,
          blacklist: bounds.blacklist.textures,
          onChange: value => handlers.handlePropTextureChange(id, value),
        },
      ]);
    };

    const props = locales.props;
    const wanted: [boolean, number, string, JSX.Element][] = [
      [config.propConfig.hats, 0, props.hats, <FaHatCowboy />],
      [config.propConfig.glasses, 1, props.glasses, <FaGlasses />],
      [config.propConfig.ear, 2, props.ear, <FaHeadphones />],
      [config.propConfig.watches, 6, props.watches, <FaClock />],
      [config.propConfig.bracelets, 7, props.bracelets, <FaRing />],
    ];

    const slots = wanted
      .filter(([enabled]) => enabled)
      .map(([, id, label, icon]) => propSlot(id, label, icon))
      .filter((entry): entry is Slot => entry !== null);

    if (slots.length > 0) clothingGroups.push({ id: 'props', label: props.title, slots });
  }

  if (clothingGroups.length > 0) {
    tabs.push({
      id: 'clothing',
      label: locales.components.title,
      icon: <FaTshirt />,
      groups: clothingGroups,
    });
  }

  /* -------------------------------------------------------------- tattoos */

  if (isPedFreemodeModel && config.tattoos) {
    const zones = Object.keys(settings.tattoos.items).filter(
      zone => zone !== 'ZONE_HAIR' && (settings.tattoos.items[zone]?.length ?? 0) > 0,
    );

    const zoneSlots = zones.map(zone => {
      const items = settings.tattoos.items[zone];
      const applied = data.tattoos?.[zone] ?? [];

      const selected = Math.min(tattooState.selection[zone] ?? 0, items.length - 1);
      const current = items[selected];
      const appliedEntry = applied.find(entry => entry.name === current.name);
      const opacity = tattooState.opacity[zone] ?? appliedEntry?.opacity ?? settings.tattoos.opacity.max;

      const controls: Control[] = [
        {
          id: `tattoo-${zone}-item`,
          label: locales.tattoos.title,
          kind: 'select',
          value: selected,
          min: 0,
          max: items.length - 1,
          step: 1,
          options: items.map(item => item.label),
          onChange: index => {
            tattooState.selectTattoo(zone, index);
            handlers.handlePreviewTattoo(items[index], opacity);
          },
        },
        {
          id: `tattoo-${zone}-opacity`,
          label: locales.tattoos.opacity,
          kind: 'range',
          value: opacity,
          savedValue: appliedEntry?.opacity,
          min: settings.tattoos.opacity.min,
          max: settings.tattoos.opacity.max,
          step: settings.tattoos.opacity.factor,
          onChange: value => {
            tattooState.setOpacity(zone, value);
            handlers.handlePreviewTattoo(current, value);
          },
        },
      ];

      return slot(
        `tattoo-${zone}`,
        locales.tattoos.items[zone] ?? zone,
        <FaPalette />,
        controls,
        appliedEntry
          ? {
              label: locales.tattoos.delete,
              danger: true,
              onClick: () => handlers.handleDeleteTattoo(current),
            }
          : {
              label: locales.tattoos.apply,
              danger: false,
              onClick: () => handlers.handleApplyTattoo(current, opacity),
            },
      );
    });

    if (zoneSlots.length > 0) {
      tabs.push({
        id: 'tattoos',
        label: locales.tattoos.title,
        icon: <FaPalette />,
        groups: [{ id: 'zones', label: locales.tattoos.title, slots: zoneSlots }],
      });
    }
  }

  return tabs;
};
