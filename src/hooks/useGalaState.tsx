'use client';

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import { GalaState, ControlMessage, createInitialState } from '@/types';
import { subscribeToChannel, sendMessage } from '@/lib/channel';
import { generateLuckyNumber } from '@/lib/luckyDraw';

type GalaAction =
  | { type: 'SET_STATE'; payload: Partial<GalaState> }
  | { type: 'TRIGGER_DRAW' }
  | { type: 'RESET_DRAW' }
  | { type: 'SET_DRAW_RESULT'; payload: number };

const galaReducer = (state: GalaState, action: GalaAction): GalaState => {
  switch (action.type) {
    case 'SET_STATE':
      return { ...state, ...action.payload };
    case 'TRIGGER_DRAW':
      return { ...state, isDrawing: true, luckyDrawResult: null };
    case 'RESET_DRAW':
      return { ...state, isDrawing: false, luckyDrawResult: null };
    case 'SET_DRAW_RESULT':
      return { ...state, isDrawing: false, luckyDrawResult: action.payload };
    default:
      return state;
  }
};

interface GalaContextType {
  state: GalaState;
  updateState: (updates: Partial<GalaState>) => void;
  startDraw: () => void;
  stopDraw: () => void;
  resetDraw: () => void;
}

const GalaContext = createContext<GalaContextType | null>(null);

interface GalaProviderProps {
  children: ReactNode;
}

export const GalaProvider = ({ children }: GalaProviderProps) => {
  const [state, dispatch] = useReducer(galaReducer, null, createInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const handleMessage = (message: ControlMessage) => {
      switch (message.type) {
        case 'STATE_UPDATE':
          if (message.payload) {
            dispatch({ type: 'SET_STATE', payload: message.payload });
          }
          break;
        case 'TRIGGER_DRAW':
          // 开始滚动
          dispatch({ type: 'TRIGGER_DRAW' });
          break;
        case 'STOP_DRAW':
          // 停止并生成结果
          const currentMax = stateRef.current.luckyDrawMax;
          const result = generateLuckyNumber(currentMax);
          dispatch({ type: 'SET_DRAW_RESULT', payload: result });
          sendMessage({
            type: 'STATE_UPDATE',
            payload: { luckyDrawResult: result, isDrawing: false },
          });
          break;
        case 'RESET_DRAW':
          dispatch({ type: 'RESET_DRAW' });
          break;
      }
    };

    const unsubscribe = subscribeToChannel(handleMessage);
    return () => unsubscribe();
  }, []);

  const updateState = useCallback((updates: Partial<GalaState>) => {
    dispatch({ type: 'SET_STATE', payload: updates });
    sendMessage({ type: 'STATE_UPDATE', payload: updates });
  }, []);

  // 开始滚动
  const startDraw = useCallback(() => {
    dispatch({ type: 'TRIGGER_DRAW' });
    sendMessage({ type: 'TRIGGER_DRAW' });
  }, []);

  // 停止并出结果
  const stopDraw = useCallback(() => {
    const currentMax = stateRef.current.luckyDrawMax;
    const result = generateLuckyNumber(currentMax);
    dispatch({ type: 'SET_DRAW_RESULT', payload: result });
    sendMessage({ type: 'STATE_UPDATE', payload: { luckyDrawResult: result, isDrawing: false } });
  }, []);

  const resetDraw = useCallback(() => {
    dispatch({ type: 'RESET_DRAW' });
    sendMessage({ type: 'RESET_DRAW' });
  }, []);

  return (
    <GalaContext.Provider value={{ state, updateState, startDraw, stopDraw, resetDraw }}>
      {children}
    </GalaContext.Provider>
  );
};

export const useGalaState = (): GalaContextType => {
  const context = useContext(GalaContext);
  if (!context) {
    throw new Error('useGalaState must be used within a GalaProvider');
  }
  return context;
};
