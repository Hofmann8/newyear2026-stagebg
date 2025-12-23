'use client';

import { GalaBackground } from '@/components/background';
import {
  CountdownPage,
  CoverPage,
  SpeechPage,
  ChapterPage,
  LotteryPage,
  LuckyDrawPage,
  EndingPage,
} from '@/components/pages';
import { GalaProvider, useGalaState } from '@/hooks/useGalaState';
import { PageType } from '@/types';

/**
 * Display page component - shows the gala content with background
 * This is the page shown on the main display/projector
 */
export default function DisplayPage() {
  return (
    <GalaProvider>
      <MainDisplay />
    </GalaProvider>
  );
}

/**
 * Inner component that uses the gala state context
 */
function MainDisplay() {
  const { state } = useGalaState();

  return (
    <GalaBackground>
      <div className="w-full h-screen">
        <PageRenderer 
          currentPage={state.currentPage} 
          state={state} 
        />
      </div>
    </GalaBackground>
  );
}

/**
 * Page renderer component - switches between pages based on current state
 */
interface PageRendererProps {
  currentPage: PageType;
  state: ReturnType<typeof useGalaState>['state'];
}

function PageRenderer({ currentPage, state }: PageRendererProps) {
  switch (currentPage) {
    case 'countdown':
      return <CountdownPage />;
    
    case 'cover':
      return <CoverPage />;
    
    case 'speech1':
      return <SpeechPage speakerNumber={1} />;
    
    case 'speech2':
      return <SpeechPage speakerNumber={2} />;
    
    case 'chapter1':
      return <ChapterPage chapterNumber={1} />;
    
    case 'chapter2':
      return <ChapterPage chapterNumber={2} />;
    
    case 'chapter3':
      return <ChapterPage chapterNumber={3} />;
    
    case 'lottery1':
      return <LotteryPage roundNumber={1} />;
    
    case 'lottery2':
      return <LotteryPage roundNumber={2} />;
    
    case 'luckyDraw':
      return (
        <LuckyDrawPage
          maxValue={state.luckyDrawMax}
          isDrawing={state.isDrawing}
          result={state.luckyDrawResult}
        />
      );
    
    case 'ending':
      return <EndingPage />;
    
    default:
      return <CoverPage />;
  }
}
