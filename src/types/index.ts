// Page type enumeration - all 11 pages in the gala system
export type PageType =
  | 'countdown'
  | 'cover'
  | 'speech1'
  | 'speech2'
  | 'chapter1'
  | 'chapter2'
  | 'chapter3'
  | 'lottery1'
  | 'lottery2'
  | 'luckyDraw'
  | 'ending';

// Global application state
export interface GalaState {
  currentPage: PageType;
  luckyDrawMax: number;
  luckyDrawResult: number | null;
  isDrawing: boolean;
}

// Control message types for cross-window communication
export type ControlMessageType = 'STATE_UPDATE' | 'TRIGGER_DRAW' | 'STOP_DRAW' | 'RESET_DRAW';

export interface ControlMessage {
  type: ControlMessageType;
  payload?: Partial<GalaState>;
}

// Page configuration metadata
export interface PageConfig {
  title: string;
  order: number;
}

// Page configuration constant with all page metadata
export const PAGE_CONFIG: Record<PageType, PageConfig> = {
  countdown: { title: '倒计时', order: 0 },
  cover: { title: '封面', order: 1 },
  speech1: { title: '致辞页1', order: 2 },
  speech2: { title: '致辞页2', order: 3 },
  chapter1: { title: '第一篇章', order: 4 },
  lottery1: { title: '第一轮抽奖', order: 5 },
  chapter2: { title: '第二篇章', order: 6 },
  lottery2: { title: '第二轮抽奖', order: 7 },
  chapter3: { title: '第三篇章', order: 8 },
  luckyDraw: { title: '幸运奖抽取', order: 9 },
  ending: { title: '尾页', order: 10 },
};

// Initial state factory
export const createInitialState = (): GalaState => ({
  currentPage: 'countdown',
  luckyDrawMax: 100,
  luckyDrawResult: null,
  isDrawing: false,
});
