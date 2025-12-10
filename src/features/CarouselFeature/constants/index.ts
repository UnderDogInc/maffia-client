export const ROLL_CONSTANTS = {
  ITEM_WIDTH_PX: 300,
  ITEM_GAP: 24,
  DURATION: 4000, // 4 секунды
  COPIES: 20, // Количество копий ролей для анимации
  MIN_ROTATIONS: 5, // Минимальное количество оборотов
  MAX_ROTATIONS: 8, // Максимальное количество оборотов
  TARGET_BLOCK_INDEX: 1, // Индекс блока для поиска роли
} as const;

export const { ITEM_WIDTH_PX, ITEM_GAP, DURATION, COPIES, MIN_ROTATIONS, MAX_ROTATIONS, TARGET_BLOCK_INDEX } = ROLL_CONSTANTS;

export const ITEM_TOTAL_WIDTH = ITEM_WIDTH_PX + ITEM_GAP;

