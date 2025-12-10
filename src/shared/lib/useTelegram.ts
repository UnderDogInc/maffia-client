import { computed } from "vue";
import {
  initDataUser,
  initDataRaw,
  themeParams,
  viewport,
  backButton,
  mainButton,
  hapticFeedback,
  cloudStorage,
  invoice,
  miniApp,
  popup,
  qrScanner,
  settingsButton,
  viewportStableHeight,
} from "@telegram-apps/sdk";

export const useTelegram = () => {
  const isTelegram = typeof window !== "undefined";

  if (!isTelegram) {
    return {
      initData: computed(() => null),
      initDataRaw: computed(() => null),
      themeParams: computed(() => null),
      viewport: computed(() => null),
      backButton: computed(() => null),
      mainButton: computed(() => null),
      hapticFeedback: computed(() => null),
      cloudStorage: computed(() => null),
      clipboard: computed(() => null),
      invoice: computed(() => null),
      miniApp: computed(() => null),
      popup: computed(() => null),
      qrScanner: computed(() => null),
      settingsButton: computed(() => null),
      viewportStableHeight: computed(() => null),
      isExpanded: computed(() => false),
      headerColor: computed(() => null),
      backgroundColor: computed(() => null),
      ready: computed(() => false),
      isIframe: computed(() => false),
    };
  }

  const user = initDataUser();
  const initData = computed(() => ({
    user: user,
  }));

  return {
    initData,
    initDataRaw,
    themeParams,
    viewport,
    backButton,
    mainButton,
    hapticFeedback,
    cloudStorage,
    invoice,
    miniApp,
    popup,
    qrScanner,
    settingsButton,
    viewportStableHeight,
  };
};
