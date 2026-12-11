import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  Difficulty,
  GameMode,
  GamePreferences,
  PlayerSymbol,
  SeriesFormat,
} from '../types/game';

interface GameSettingsProps {
  isOpen: boolean;
  preferences: GamePreferences;
  onClose: () => void;
  onApplySettings: (updated: GamePreferences) => void;
}

export const GameSettings: React.FC<GameSettingsProps> = ({
  isOpen,
  preferences,
  onClose,
  onApplySettings,
}) => {
  const [draft, setDraft] = useState<GamePreferences>(preferences);

  useEffect(() => {
    if (isOpen) {
      setDraft(preferences);
    }
  }, [isOpen, preferences]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: GamePreferences = {
      ...draft,
      playerNames: {
        playerX: draft.playerNames.playerX.trim() || 'Player 1',
        playerO: draft.playerNames.playerO.trim() || 'Player 2',
      },
    };
    onApplySettings(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <h2
            id="settings-modal-title"
            className="font-display text-xl font-bold text-slate-950 dark:text-white"
          >
            Match Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Game Mode */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Game Mode
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
              {(
                [
                  { id: 'pvp', label: 'Player vs Player' },
                  { id: 'ai', label: 'Player vs Computer' },
                ] as Array<{ id: GameMode; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, mode: opt.id }))}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    draft.mode === opt.id
                      ? 'bg-white dark:bg-slate-950 text-sky-600 dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* AI Difficulty & Symbol */}
          {draft.mode === 'ai' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  AI Difficulty
                </label>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, difficulty: level }))}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold capitalize transition-colors whitespace-nowrap shrink-0 ${
                        draft.difficulty === level
                          ? 'bg-white dark:bg-slate-950 text-purple-600 dark:text-purple-400 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Your Symbol
                </label>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                  {(['X', 'O'] as PlayerSymbol[]).map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, humanSymbol: sym }))}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        draft.humanSymbol === sym
                          ? 'bg-white dark:bg-slate-950 text-sky-600 dark:text-sky-400 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {sym === 'X' ? 'Play as X' : 'Play as O'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Series Format */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Match Series Format
            </label>
            <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
              {(
                [
                  { value: 1, label: 'Single Game' },
                  { value: 3, label: 'Best of 3' },
                  { value: 5, label: 'Best of 5' },
                ] as Array<{ value: SeriesFormat; label: string }>
              ).map((fmt) => (
                <button
                  key={fmt.value}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, seriesFormat: fmt.value }))}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    draft.seriesFormat === fmt.value
                      ? 'bg-white dark:bg-slate-950 text-sky-600 dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Player Name Customization */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="player-x-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {draft.mode === 'ai' && draft.humanSymbol === 'O'
                  ? 'Computer Name (X)'
                  : 'Player X Name'}
              </label>
              <input
                id="player-x-name"
                type="text"
                maxLength={20}
                value={draft.playerNames.playerX}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    playerNames: { ...prev.playerNames, playerX: e.target.value },
                  }))
                }
                placeholder="Player 1"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="player-o-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {draft.mode === 'ai' && draft.humanSymbol === 'X'
                  ? 'Computer Name (O)'
                  : 'Player O Name'}
              </label>
              <input
                id="player-o-name"
                type="text"
                maxLength={20}
                value={draft.playerNames.playerO}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    playerNames: { ...prev.playerNames, playerO: e.target.value },
                  }))
                }
                placeholder="Player 2"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 transition-all shadow-sm"
            >
              Apply &amp; Start
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
