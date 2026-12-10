import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTransition as useTransitionAnimation, animated } from 'react-spring';
import { FaTrashAlt } from 'react-icons/fa';
import { useNuiState } from '../../hooks/nuiState';
import Nui from '../../Nui';
import mock from '../../mock';
import { DEV_CONFIG, DEV_LOCALES, DEV_TATTOOS } from '../../devMocks';

import {
  CustomizationConfig,
  PedAppearance,
  AppearanceSettings,
  PedHeadBlend,
  PedFaceFeatures,
  PedHeadOverlays,
  PedHeadOverlayValue,
  PedHair,
  CameraState,
  ClothesState,
  Tattoo,
  TattoosSettings,
} from './interfaces';

import {
  APPEARANCE_INITIAL_STATE,
  SETTINGS_INITIAL_STATE,
  CAMERA_INITIAL_STATE,
  ROTATE_INITIAL_STATE,
  CLOTHES_INITIAL_STATE,
} from './settings';

import Options from './Options';
import Modal from '../Modal';
import { buildTabs } from './model/buildTabs';
import { Slot, offsetValue } from './model/controls';
import { TitleBlock, TabPills, SlotList } from './ui/Sidebar';
import RadialPicker from './ui/RadialPicker';
import FocusCard from './ui/FocusCard';

import { Wrapper, Sidebar, Dial, GhostButton } from './styles';

if (!import.meta.env.PROD) {
  const swatches = Array.from({ length: 24 }, (_, index) => {
    const hue = (index * 15) % 360;
    const to255 = (n: number) => Math.round(n * 255);
    const f = (n: number) => {
      const k = (n + hue / 30) % 12;
      return to255(0.5 - 0.35 * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    };
    return [f(0), f(8), f(4)];
  });

  const devSettings = {
    ...SETTINGS_INITIAL_STATE,
    eyeColor: { min: 0, max: 24 },
    tattoos: { ...SETTINGS_INITIAL_STATE.tattoos, items: DEV_TATTOOS },
    hair: {
      ...SETTINGS_INITIAL_STATE.hair,
      color: { items: swatches },
      highlight: { items: swatches },
    },
  };

  mock('appearance_get_settings', () => ({ appearanceSettings: devSettings }));

  mock('appearance_get_data', () => ({
    config: DEV_CONFIG,
    appearanceData: { ...APPEARANCE_INITIAL_STATE, model: 'mp_f_freemode_01' },
  }));

  mock('appearance_get_locales', () => DEV_LOCALES);

  /* The game hands back the settings for the one item that changed - mirroring
     that here keeps the preview from corrupting its own settings. */
  mock('appearance_change_model', (model: string) => ({
    appearanceSettings: devSettings,
    appearanceData: { ...APPEARANCE_INITIAL_STATE, model },
  }));

  mock('appearance_change_component', (component: { component_id: number }) =>
    devSettings.components.find(entry => entry.component_id === component.component_id),
  );

  mock('appearance_change_prop', (prop: { prop_id: number }) =>
    devSettings.props.find(entry => entry.prop_id === prop.prop_id),
  );

  mock('appearance_change_hair', () => devSettings.hair);

  mock('appearance_apply_tattoo', () => true);
  mock('appearance_preview_tattoo', () => true);
  mock('appearance_delete_tattoo', () => true);
}

const Appearance = () => {
  const [config, setConfig] = useState<CustomizationConfig>();

  const [data, setData] = useState<PedAppearance>();
  const [storedData, setStoredData] = useState<PedAppearance>();
  const [appearanceSettings, setAppearanceSettings] = useState<AppearanceSettings>();

  const [camera, setCamera] = useState(CAMERA_INITIAL_STATE);
  const [rotate, setRotate] = useState(ROTATE_INITIAL_STATE);
  const [clothes, setClothes] = useState(CLOTHES_INITIAL_STATE);

  const [saveModal, setSaveModal] = useState(false);
  const [exitModal, setExitModal] = useState(false);

  /* Navigation: which tab, which row of that tab, and which of the row's
     values the dial is currently driving. */
  const [activeTabId, setActiveTabId] = useState('');
  const [activeSlotId, setActiveSlotId] = useState('');
  const [focusedControlId, setFocusedControlId] = useState('');

  /* Tattoo browsing state - the ped only knows what is applied. */
  const [tattooSelection, setTattooSelection] = useState<Record<string, number>>({});
  const [tattooOpacity, setTattooOpacity] = useState<Record<string, number>>({});

  const { display, setDisplay, locales, setLocales } = useNuiState();

  const wrapperTransition = useTransitionAnimation(display.appearance, null, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });

  const saveModalTransition = useTransitionAnimation(saveModal, null, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });

  const exitModalTransition = useTransitionAnimation(exitModal, null, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });

  const handleTurnAround = useCallback(() => {
    Nui.post('appearance_turn_around');
  }, []);

  const handleSetClothes = useCallback(
    (key: keyof ClothesState) => {
      setClothes({ ...clothes, [key]: !clothes[key] });
      if (!clothes[key]) {
        Nui.post('appearance_remove_clothes', key);
      } else {
        Nui.post('appearance_wear_clothes', { data, key });
      }
    },
    [data, clothes, setClothes],
  );

  const handleSetCamera = useCallback(
    (key: keyof CameraState) => {
      setCamera({ ...CAMERA_INITIAL_STATE, [key]: !camera[key] });
      setRotate(ROTATE_INITIAL_STATE);

      if (!camera[key]) {
        Nui.post('appearance_set_camera', key);
      } else {
        Nui.post('appearance_set_camera', 'default');
      }
    },
    [camera, setCamera, setRotate],
  );

  const handleRotateLeft = useCallback(() => {
    setRotate({ left: !rotate.left, right: false });

    if (!rotate.left) {
      Nui.post('appearance_rotate_camera', 'left');
    } else {
      Nui.post('appearance_set_camera', 'current');
    }
  }, [setRotate, rotate]);

  const handleRotateRight = useCallback(() => {
    setRotate({ left: false, right: !rotate.right });

    if (!rotate.right) {
      Nui.post('appearance_rotate_camera', 'right');
    } else {
      Nui.post('appearance_set_camera', 'current');
    }
  }, [setRotate, rotate]);

  const handleSaveModal = useCallback(() => {
    setSaveModal(true);
  }, [setSaveModal]);

  const handleExitModal = useCallback(() => {
    setExitModal(true);
  }, [setExitModal]);

  const handleSave = useCallback(
    async (accept: boolean) => {
      if (accept) {
        await Nui.post('appearance_save', data);
        setSaveModal(false);
      } else {
        setSaveModal(false);
      }
    },
    [setSaveModal, data],
  );

  const handleExit = useCallback(
    async (accept: boolean) => {
      if (accept) {
        await Nui.post('appearance_exit');
        setExitModal(false);
      } else {
        setExitModal(false);
      }
    },
    [setExitModal],
  );

  const handleModelChange = useCallback(
    async (value: string) => {
      const { appearanceSettings: _appearanceSettings, appearanceData } = await Nui.post(
        'appearance_change_model',
        value,
      );

      setAppearanceSettings(_appearanceSettings);
      setData(appearanceData);
    },
    [setData, setAppearanceSettings],
  );

  const handleHeadBlendChange = useCallback(
    (key: keyof PedHeadBlend, value: number) => {
      if (!data) return;

      const updatedHeadBlend = { ...data.headBlend, [key]: value };

      const updatedData = { ...data, headBlend: updatedHeadBlend };

      setData(updatedData);

      Nui.post('appearance_change_head_blend', updatedHeadBlend);
    },
    [data, setData],
  );

  const handleFaceFeatureChange = useCallback(
    (key: keyof PedFaceFeatures, value: number) => {
      if (!data) return;

      const updatedFaceFeatures = { ...data.faceFeatures, [key]: value };

      const updatedData = { ...data, faceFeatures: updatedFaceFeatures };

      setData(updatedData);

      Nui.post('appearance_change_face_feature', updatedFaceFeatures);
    },
    [data, setData],
  );

  const handleHairChange = useCallback(
    async (key: keyof PedHair, value: number) => {
      if (!data || !appearanceSettings) return;

      const updatedHair = { ...data.hair, [key]: value };

      const updatedData = { ...data, hair: updatedHair };

      setData(updatedData);

      const updatedHairSettings = await Nui.post('appearance_change_hair', updatedHair);

      const updatedSettings = { ...appearanceSettings, hair: updatedHairSettings };

      setAppearanceSettings(updatedSettings);
    },
    [data, setData, appearanceSettings, setAppearanceSettings],
  );

  const handleChangeFade = useCallback(async (value: number) => {
    if (!data || !appearanceSettings) return;
      const { tattoos } = data;
      const updatedTattoos = { ...tattoos };
      const tattoo = appearanceSettings.tattoos.items['ZONE_HAIR'][value]
      if (!updatedTattoos[tattoo.zone]) updatedTattoos[tattoo.zone] = [];
      updatedTattoos[tattoo.zone] = [tattoo];
      await Nui.post('appearance_apply_tattoo', updatedTattoos);
      setData({ ...data, tattoos: updatedTattoos });
  }, [appearanceSettings, data, setData])

  const handleHeadOverlayChange = useCallback(
    (key: keyof PedHeadOverlays, option: keyof PedHeadOverlayValue, value: number) => {
      if (!data) return;

      const updatedValue = { ...data.headOverlays[key], [option]: value };

      const updatedData = { ...data, headOverlays: { ...data.headOverlays, [key]: updatedValue } };

      setData(updatedData);

      Nui.post('appearance_change_head_overlay', { ...data.headOverlays, [key]: updatedValue });
    },
    [data, setData],
  );

  const handleEyeColorChange = useCallback(
    (value: number) => {
      if (!data) return;

      const updatedData = { ...data, eyeColor: value };

      setData(updatedData);

      Nui.post('appearance_change_eye_color', value);
    },
    [data, setData],
  );

  const handleComponentDrawableChange = useCallback(
    async (component_id: number, drawable: number) => {
      if (!data || !appearanceSettings) return;

      const component = data.components.find(c => c.component_id === component_id);

      if (!component) return;

      const updatedComponent = { ...component, drawable, texture: 0 };

      const filteredComponents = data.components.filter(c => c.component_id !== component_id);

      const updatedComponents = [...filteredComponents, updatedComponent];

      const updatedData = { ...data, components: updatedComponents };

      setData(updatedData);

      const updatedComponentSettings = await Nui.post('appearance_change_component', updatedComponent);

      const filteredComponentsSettings = appearanceSettings.components.filter(c => c.component_id !== component_id);

      const updatedComponentsSettings = [...filteredComponentsSettings, updatedComponentSettings];

      const updatedSettings = { ...appearanceSettings, components: updatedComponentsSettings };

      setAppearanceSettings(updatedSettings);
    },
    [data, setData, appearanceSettings, setAppearanceSettings],
  );

  const handleComponentTextureChange = useCallback(
    async (component_id: number, texture: number) => {
      if (!data || !appearanceSettings) return;

      const component = data.components.find(c => c.component_id === component_id);

      if (!component) return;

      const updatedComponent = { ...component, texture };

      const filteredComponents = data.components.filter(c => c.component_id !== component_id);

      const updatedComponents = [...filteredComponents, updatedComponent];

      const updatedData = { ...data, components: updatedComponents };

      setData(updatedData);

      const updatedComponentSettings = await Nui.post('appearance_change_component', updatedComponent);

      const filteredComponentsSettings = appearanceSettings.components.filter(c => c.component_id !== component_id);

      const updatedComponentsSettings = [...filteredComponentsSettings, updatedComponentSettings];

      const updatedSettings = { ...appearanceSettings, components: updatedComponentsSettings };

      setAppearanceSettings(updatedSettings);
    },
    [data, setData, appearanceSettings, setAppearanceSettings],
  );

  const handlePropDrawableChange = useCallback(
    async (prop_id: number, drawable: number) => {
      if (!data || !appearanceSettings) return;

      const prop = data.props.find(p => p.prop_id === prop_id);

      if (!prop) return;

      const updatedProp = { ...prop, drawable, texture: 0 };

      const filteredProps = data.props.filter(p => p.prop_id !== prop_id);

      const updatedProps = [...filteredProps, updatedProp];

      const updatedData = { ...data, props: updatedProps };

      setData(updatedData);

      const updatedPropSettings = await Nui.post('appearance_change_prop', updatedProp);

      const filteredPropsSettings = appearanceSettings.props.filter(c => c.prop_id !== prop_id);

      const updatedPropsSettings = [...filteredPropsSettings, updatedPropSettings];

      const updatedSettings = { ...appearanceSettings, props: updatedPropsSettings };

      setAppearanceSettings(updatedSettings);
    },
    [data, setData, appearanceSettings, setAppearanceSettings],
  );

  const handlePropTextureChange = useCallback(
    async (prop_id: number, texture: number) => {
      if (!data || !appearanceSettings) return;

      const prop = data.props.find(p => p.prop_id === prop_id);

      if (!prop) return;

      const updatedProp = { ...prop, texture };

      const filteredProps = data.props.filter(p => p.prop_id !== prop_id);

      const updatedProps = [...filteredProps, updatedProp];

      const updatedData = { ...data, props: updatedProps };

      setData(updatedData);

      const updatedPropSettings = await Nui.post('appearance_change_prop', updatedProp);

      const filteredPropsSettings = appearanceSettings.props.filter(c => c.prop_id !== prop_id);

      const updatedPropsSettings = [...filteredPropsSettings, updatedPropSettings];

      const updatedSettings = { ...appearanceSettings, props: updatedPropsSettings };

      setAppearanceSettings(updatedSettings);
    },
    [data, setData, appearanceSettings, setAppearanceSettings],
  );

  const isPedFreemodeModel = useMemo(() => {
    if (!data) return false;

    return data.model === 'mp_m_freemode_01' || data.model === 'mp_f_freemode_01';
  }, [data]);

  const isPedMale = useMemo(() => {
    if(!data) return;

    if (data.model === 'mp_m_freemode_01') {
      return true;
    }

    return false
  }, [data]);

  const filterTattoos = useCallback(
    (tattooSettings: TattoosSettings) => {
      for (const zone in tattooSettings.items) {
        tattooSettings.items[zone] = tattooSettings.items[zone].filter(tattoo => {
          if (isPedMale && tattoo.hashMale !== '') {
            return tattoo;
          } else if (!isPedMale && tattoo.hashFemale !== '') {
            return tattoo;
          }
        });
      }
      return tattooSettings;
    },
    [isPedMale],
  );

  const handleApplyTattoo = useCallback(
    async (tattoo: Tattoo, opacity: number) => {
      if (!data) return;
      tattoo.opacity = opacity;
      const { tattoos } = data;
      const updatedTattoos = JSON.parse(JSON.stringify({ ...tattoos}));
      if (!updatedTattoos[tattoo.zone]) updatedTattoos[tattoo.zone] = [];
      updatedTattoos[tattoo.zone].push(tattoo);
      const applied = await Nui.post('appearance_apply_tattoo', {tattoo, updatedTattoos});
      if(applied) {
        setData({ ...data, tattoos: updatedTattoos });
      }
    },
    [data, setData],
  );

  const handlePreviewTattoo = useCallback(
    (tattoo: Tattoo, opacity: number) => {
      if (!data) return;
      tattoo.opacity = opacity;
      const { tattoos } = data;
      Nui.post('appearance_preview_tattoo', { data: tattoos, tattoo });
    },
    [data],
  );

  const handleDeleteTattoo = useCallback(
    async (tattoo: Tattoo) => {
      if (!data) return;
      const { tattoos } = data;
      const updatedTattoos = tattoos;
      // eslint-disable-next-line prettier/prettier
      updatedTattoos[tattoo.zone] = updatedTattoos[tattoo.zone].filter(tattooDelete => tattooDelete.name !== tattoo.name);
      await Nui.post('appearance_delete_tattoo', updatedTattoos);
      setData({ ...data, tattoos: updatedTattoos });
    },
    [data, setData],
  );

  const handleClearTattoos = useCallback(
    async () => {
      if (!data) return;
      const { tattoos } = data;
      const updatedTattoos = { ...tattoos };
      for (var zone in updatedTattoos) {
        if (zone !== "ZONE_HAIR") {
          updatedTattoos[zone] = [];
        }
      }
      await Nui.post('appearance_delete_tattoo', updatedTattoos);
      setData({ ...data, tattoos: updatedTattoos });
    },
    [data, setData],
  );

  useEffect(() => {
    if(!locales) {
      Nui.post('appearance_get_locales').then(result => setLocales(result));
    }

    Nui.onEvent('appearance_display', (data : any) => {
      setDisplay({ appearance: true, asynchronous: data.asynchronous });
    });

    Nui.onEvent('appearance_hide', () => {
      setDisplay({ appearance: false, asynchronous: false });
      setData(APPEARANCE_INITIAL_STATE);
      setStoredData(APPEARANCE_INITIAL_STATE);
      //setAppearanceSettings(SETTINGS_INITIAL_STATE);
      setCamera(CAMERA_INITIAL_STATE);
      setRotate(ROTATE_INITIAL_STATE);
    });
  }, []);

  const fetchData = useCallback(async () => {
    const result = await Nui.post('appearance_get_data');
    setConfig(result.config);
    setStoredData(result.appearanceData);
    setData(result.appearanceData);
  }, []);

  const fetchSettings = useCallback(async () => {
    if(appearanceSettings === undefined || appearanceSettings === SETTINGS_INITIAL_STATE) {
      const result = await Nui.post('appearance_get_settings');
      setAppearanceSettings(result.appearanceSettings);
    }
  }, []);

  useEffect(() => {
    if (display.appearance) {
      if(display.asynchronous) {
        (async () => {
          await fetchSettings();
          await fetchData();
        })();
      } else {
        fetchSettings().catch(console.error);
        fetchData().catch(console.error);
      }
    }
  }, [display.appearance]);

  const selectTattoo = useCallback((zone: string, index: number) => {
    setTattooSelection(state => ({ ...state, [zone]: index }));
  }, []);

  const setZoneOpacity = useCallback((zone: string, value: number) => {
    setTattooOpacity(state => ({ ...state, [zone]: value }));
  }, []);

  /* Every category, row and value in one description the dial can drive. */
  const tabs = useMemo(() => {
    if (!locales || !config || !appearanceSettings || !data || !storedData) return [];

    return buildTabs({
      locales,
      config,
      settings: { ...appearanceSettings, tattoos: filterTattoos(appearanceSettings.tattoos) },
      data,
      storedData,
      isPedFreemodeModel,
      tattooState: {
        selection: tattooSelection,
        opacity: tattooOpacity,
        selectTattoo,
        setOpacity: setZoneOpacity,
      },
      handlers: {
        handleModelChange,
        handleHeadBlendChange,
        handleFaceFeatureChange,
        handleHairChange,
        handleChangeFade,
        handleHeadOverlayChange,
        handleEyeColorChange,
        handleComponentDrawableChange,
        handleComponentTextureChange,
        handlePropDrawableChange,
        handlePropTextureChange,
        handleApplyTattoo,
        handlePreviewTattoo,
        handleDeleteTattoo,
      },
    });
  }, [
    locales,
    config,
    appearanceSettings,
    data,
    storedData,
    isPedFreemodeModel,
    tattooSelection,
    tattooOpacity,
    filterTattoos,
    selectTattoo,
    setZoneOpacity,
    handleModelChange,
    handleHeadBlendChange,
    handleFaceFeatureChange,
    handleHairChange,
    handleChangeFade,
    handleHeadOverlayChange,
    handleEyeColorChange,
    handleComponentDrawableChange,
    handleComponentTextureChange,
    handlePropDrawableChange,
    handlePropTextureChange,
    handleApplyTattoo,
    handlePreviewTattoo,
    handleDeleteTattoo,
  ]);

  const activeTab = useMemo(() => tabs.find(tab => tab.id === activeTabId) ?? tabs[0], [tabs, activeTabId]);

  const slotsOfTab = useMemo(() => activeTab?.groups.flatMap(group => group.slots) ?? [], [activeTab]);

  const activeSlot = useMemo(
    () => slotsOfTab.find(slot => slot.id === activeSlotId) ?? slotsOfTab[0],
    [slotsOfTab, activeSlotId],
  );

  const focusedControl = useMemo(
    () => activeSlot?.controls.find(control => control.id === focusedControlId) ?? activeSlot?.controls[0],
    [activeSlot, focusedControlId],
  );

  /* Held alt edits the value after the one on the dial - drawable then texture,
     style then opacity - so both can be tuned without moving the dial. */
  const altControl = useMemo(() => {
    if (!activeSlot || !focusedControl || activeSlot.controls.length < 2) return undefined;

    const index = activeSlot.controls.findIndex(control => control.id === focusedControl.id);

    return activeSlot.controls[(index + 1) % activeSlot.controls.length];
  }, [activeSlot, focusedControl]);

  const handleDialWheel = useCallback(
    (event: React.WheelEvent) => {
      const target = event.altKey ? altControl ?? focusedControl : focusedControl;

      if (!target) return;

      /* Some browsers turn a modified wheel into horizontal scrolling. */
      const delta = event.deltaY !== 0 ? event.deltaY : event.deltaX;

      if (delta === 0) return;

      const next = offsetValue(target, target.value, delta > 0 ? 1 : -1);

      if (next !== null) target.onChange(next);
    },
    [altControl, focusedControl],
  );

  /* Keep the selection pointing at something that still exists - swapping ped
     model or toggling a config option can remove rows underneath it. */
  useEffect(() => {
    if (activeTab && activeTab.id !== activeTabId) setActiveTabId(activeTab.id);
  }, [activeTab, activeTabId]);

  useEffect(() => {
    if (activeSlot && activeSlot.id !== activeSlotId) setActiveSlotId(activeSlot.id);
  }, [activeSlot, activeSlotId]);

  useEffect(() => {
    if (focusedControl && focusedControl.id !== focusedControlId) setFocusedControlId(focusedControl.id);
  }, [focusedControl, focusedControlId]);

  /* Arrow keys drive the dial, page keys jump ten at a time - browsing 500+
     drawables one click at a time is not realistic. */
  useEffect(() => {
    if (!display.appearance || !focusedControl) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      /* Arrows belong to the caret while a value is being typed. */
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      const steps: Record<string, number> = {
        ArrowUp: -1,
        ArrowLeft: -1,
        ArrowDown: 1,
        ArrowRight: 1,
        PageUp: -10,
        PageDown: 10,
      };

      const offset = steps[event.key];
      if (offset === undefined) return;

      event.preventDefault();

      const next = offsetValue(focusedControl, focusedControl.value, offset);
      if (next !== null) focusedControl.onChange(next);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [display.appearance, focusedControl]);

  const handleSelectTab = useCallback((id: string) => {
    setActiveTabId(id);
    setActiveSlotId('');
    setFocusedControlId('');
  }, []);

  const handleSelectSlot = useCallback((slot: Slot) => {
    setActiveSlotId(slot.id);
    setFocusedControlId(slot.controls[0]?.id ?? '');
  }, []);

  if (!display.appearance || !config || !appearanceSettings || !data || !storedData || !locales) {
    return null;
  }

  return (
    <>
      {wrapperTransition.map(
        ({ item, key, props: style }) =>
          item &&
          activeTab &&
          activeSlot && (
            <animated.div key={key} style={style}>
              <Wrapper>
                <Sidebar>
                  <TitleBlock eyebrow={activeTab.label} title={activeSlot.label} subtitle={activeSlot.description} />

                  <TabPills tabs={tabs} activeId={activeTab.id} onSelect={handleSelectTab} />

                  <SlotList tab={activeTab} activeSlotId={activeSlot.id} onSelect={handleSelectSlot} />

                  {activeTab.id === 'tattoos' && (
                    <GhostButton type="button" onClick={handleClearTattoos}>
                      <FaTrashAlt />
                      {locales.tattoos.deleteAll}
                    </GhostButton>
                  )}

                  <Options
                    camera={camera}
                    rotate={rotate}
                    clothes={clothes}
                    handleSetClothes={handleSetClothes}
                    handleSetCamera={handleSetCamera}
                    handleTurnAround={handleTurnAround}
                    handleRotateLeft={handleRotateLeft}
                    handleRotateRight={handleRotateRight}
                    handleSave={handleSaveModal}
                    handleExit={handleExitModal}
                    enableExit={config.enableExit}
                    saveLabel={locales.modal.save.title}
                    exitLabel={locales.modal.exit.title}
                  />
                </Sidebar>

                <Dial onWheel={handleDialWheel}>
                  {/* Keyed so switching value remounts the dial instead of
                      animating entries between two unrelated lists. */}
                  {focusedControl && <RadialPicker key={focusedControl.id} control={focusedControl} />}
                  <FocusCard
                    slot={activeSlot}
                    focusedId={focusedControl?.id ?? ''}
                    altId={altControl?.id}
                    onFocus={setFocusedControlId}
                  />
                </Dial>
              </Wrapper>
            </animated.div>
          ),
      )}
      {saveModalTransition.map(
        ({ item, key, props: style }) =>
          item && (
            <animated.div key={key} style={style}>
              <Modal
                title={locales.modal.save.title}
                description={locales.modal.save.description}
                accept={locales.modal.accept}
                decline={locales.modal.decline}
                handleAccept={() => handleSave(true)}
                handleDecline={() => handleSave(false)}
              />
            </animated.div>
          ),
      )}
      {exitModalTransition.map(
        ({ item, key, props: style }) =>
          item && (
            <animated.div key={key} style={style}>
              <Modal
                title={locales.modal.exit.title}
                description={locales.modal.exit.description}
                accept={locales.modal.accept}
                decline={locales.modal.decline}
                handleAccept={() => handleExit(true)}
                handleDecline={() => handleExit(false)}
              />
            </animated.div>
          ),
      )}
    </>
  );
};

export default Appearance;
