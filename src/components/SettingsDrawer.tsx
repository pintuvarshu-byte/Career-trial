import { useEffect, useState } from 'react';
import { Eye, EyeOff, KeyRound, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface SettingsDrawerProps {
  open: boolean;
  anthropicApiKey: string;
  onSaveKey: (key: string) => void;
  onClose: () => void;
}

export function SettingsDrawer({
  open,
  anthropicApiKey,
  onSaveKey,
  onClose,
}: SettingsDrawerProps) {
  const [draftKey, setDraftKey] = useState(anthropicApiKey);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    if (open) {
      setDraftKey(anthropicApiKey);
    }
  }, [open, anthropicApiKey]);

  const handleApply = () => {
    onSaveKey(draftKey.trim());
    onClose();
  };

  const handleClear = () => {
    setDraftKey('');
    onSaveKey('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-drawer-title"
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-white/10 bg-[#0E1529] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <KeyRound className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                  <h2
                    id="settings-drawer-title"
                    className="font-display text-lg font-semibold text-slate-100"
                  >
                    Agent Settings
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close settings"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-100">
                    <ShieldCheck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>
                      Current Engine:{' '}
                      {anthropicApiKey.trim()
                        ? 'Live LLM Mode (Anthropic Claude)'
                        : 'Simulated Agent (Zero-Config)'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    CareerTrial works out of the box with its built-in Simulated Agent.
                    Providing an optional key upgrades answer grading to live Claude
                    evaluation and silently falls back to the Simulated Agent if any request fails.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="anthropic-key-input"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Paste an Anthropic API key to enable live LLM mode
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="anthropic-key-input"
                      type={showKey ? 'text' : 'password'}
                      value={draftKey}
                      onChange={(e) => setDraftKey(e.target.value)}
                      placeholder="sk-ant-api03-..."
                      autoComplete="off"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/70 py-2.5 pl-3.5 pr-11 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey((prev) => !prev)}
                      aria-label={showKey ? 'Hide API key' : 'Show API key'}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Stored in React memory only for this session. Never saved to browser storage or sent anywhere except Anthropic when evaluating an answer.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                Use Simulated Agent
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                Save Settings
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
