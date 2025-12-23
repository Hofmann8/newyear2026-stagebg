'use client';

import { GalaProvider, useGalaState } from '@/hooks/useGalaState';
import { PageType, PAGE_CONFIG } from '@/types';

export default function ControlPage() {
  return (
    <GalaProvider>
      <ControlPanel />
    </GalaProvider>
  );
}

function ControlPanel() {
  const { state, updateState, startDraw, stopDraw, resetDraw } = useGalaState();

  const sortedPages = Object.entries(PAGE_CONFIG)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([key, config]) => ({ key: key as PageType, ...config }));

  const handlePageChange = (page: PageType) => {
    updateState({ currentPage: page });
  };

  const handleMaxValueChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 1) {
      updateState({ luckyDrawMax: numValue });
    }
  };

  const openMainDisplay = () => {
    window.open('/display', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-3xl font-bold text-cyan-400">晚会控制台</h1>
          <p className="text-gray-400 mt-2">本立之夜 - 化学系2026迎新年晚会</p>
          <button
            onClick={openMainDisplay}
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-all"
          >
            打开主显示窗口
          </button>
        </header>

        {/* Current Page Status */}
        <section className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-cyan-300 mb-2">当前页面</h2>
          <div className="text-2xl font-bold text-white">
            {PAGE_CONFIG[state.currentPage].title}
          </div>
        </section>

        {/* Page Navigation */}
        <section className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-cyan-300 mb-4">页面切换</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {sortedPages.map((page) => (
              <button
                key={page.key}
                onClick={() => handlePageChange(page.key)}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  state.currentPage === page.key
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
              >
                {page.title}
              </button>
            ))}
          </div>
        </section>

        {/* Speech 1 Settings - 已固定内容 */}
        <section className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-cyan-300 mb-2">致辞页1</h2>
          <p className="text-gray-400">化学系党委书记兼副系主任 <span className="text-cyan-400">胡吉明</span> 致辞</p>
        </section>

        {/* Speech 2 Settings - 已固定内容 */}
        <section className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-cyan-300 mb-2">致辞页2</h2>
          <p className="text-gray-400">化学系89级研究生系友、浙江本立科技股份有限公司董事长 <span className="text-cyan-400">吴政杰</span> 致辞</p>
        </section>

        {/* Lucky Draw Settings */}
        <section className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-cyan-300 mb-4">幸运奖抽取设置</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-gray-300 w-32">最大值 (X):</label>
              <input
                type="number"
                min="1"
                value={state.luckyDrawMax}
                onChange={(e) => handleMaxValueChange(e.target.value)}
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="text-gray-300 w-32">当前结果:</label>
              <span className="text-3xl font-bold text-yellow-400">
                {state.luckyDrawResult !== null ? state.luckyDrawResult : '—'}
              </span>
              <span className="text-gray-500 text-sm">
                {state.isDrawing ? '(滚动中...)' : ''}
              </span>
            </div>
            <div className="flex gap-4">
              {!state.isDrawing ? (
                <button
                  onClick={startDraw}
                  className="flex-1 px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-400 hover:to-purple-400 shadow-lg transition-all"
                >
                  开始滚动
                </button>
              ) : (
                <button
                  onClick={stopDraw}
                  className="flex-1 px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-400 hover:to-orange-400 shadow-lg transition-all animate-pulse"
                >
                  停！
                </button>
              )}
              <button
                onClick={resetDraw}
                className="px-6 py-3 bg-gray-700 text-gray-300 rounded-lg font-medium hover:bg-gray-600 hover:text-white transition-all"
              >
                重置
              </button>
            </div>
            <p className="text-gray-500 text-sm">点击「开始滚动」后，领导喊停时点击「停！」按钮</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>BroadcastChannel 实时同步已启用</span>
          </div>
          <p>控制台与显示页面通过 BroadcastChannel API 实现跨窗口实时同步</p>
        </footer>
      </div>
    </div>
  );
}
