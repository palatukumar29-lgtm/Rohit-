import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Lock, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';
import GyanLogo from './GyanLogo';

interface PasscodeLockProps {
  onUnlock: () => void;
}

export const PasscodeLock: React.FC<PasscodeLockProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  // Clear error on typing
  useEffect(() => {
    if (error) setError('');
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedInput = password.trim();
    
    if (trimmedInput === 'ROHIT2') {
      setIsSuccess(true);
      setError('');
      // Save unlock status to localStorage
      localStorage.setItem('gyan_vistar_app_unlocked', 'true');
      
      // Delay slightly for success animation transition
      setTimeout(() => {
        onUnlock();
      }, 800);
    } else {
      setShake(true);
      setError('Incorrect Password. Please try again.');
      setPassword('');
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleQuickFill = () => {
    setPassword('ROHIT2');
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-radial from-slate-900 via-gray-950 to-black text-white px-4 overflow-y-auto">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md flex flex-col items-center text-center z-10 py-8"
      >
        {/* Pulsing logo */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="mb-6"
        >
          <GyanLogo size={140} glow={true} />
        </motion.div>

        {/* Institution Title */}
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-white to-orange-400 bg-clip-text text-transparent mb-1 px-2 font-sans">
          GYAN VISTAR
        </h1>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-semibold mb-2">
          Coaching Centre
        </p>
        <p className="text-gray-400 text-sm max-w-xs mb-8 italic">
          "Empowering Minds, Expanding Horizons"
        </p>

        {/* Password Form Panel */}
        <motion.div
          animate={shake ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Top Lock Indicator */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-orange-500" />
          
          <div className="flex items-center justify-center space-x-2 mb-4 text-slate-400 text-xs uppercase tracking-wider font-semibold">
            <Lock size={12} className="text-orange-400" />
            <span>Secure Access Shield</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-left text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 ml-1">
                Enter App Password
              </label>
              <div className="relative">
                <input
                  id="app-passcode-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/90 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-2xl py-3.5 pl-4 pr-12 text-center text-lg font-mono tracking-widest text-emerald-300 placeholder-slate-700 transition-all outline-none"
                  autoFocus
                  disabled={isSuccess}
                />
                
                {/* Show/Hide Button */}
                <button
                  id="toggle-passcode-visibility"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-slate-300 rounded-full hover:bg-slate-800/50 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error Notification */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center space-x-2 text-red-400 bg-red-950/40 border border-red-900/50 rounded-xl p-3 text-sm text-left"
                >
                  <ShieldAlert size={16} className="shrink-0 text-red-500" />
                  <span className="font-medium text-xs leading-relaxed">{error}</span>
                </motion.div>
              )}

              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-2 text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 rounded-xl p-3 text-sm text-left justify-center"
                >
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400 animate-bounce" />
                  <span className="font-semibold text-xs tracking-wide">Access Granted. Launching Gyan Vistar...</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              id="submit-passcode"
              type="submit"
              disabled={!password || isSuccess}
              className="w-full bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-500 hover:to-orange-400 disabled:from-slate-800 disabled:to-slate-800 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center space-x-2 transition-all duration-300 transform active:scale-[0.98] cursor-pointer shadow-lg shadow-orange-950/10"
            >
              <span className="tracking-wide">UNLOCK APPLICATION</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Quick-fill button for developers and reviewers */}
          <div className="mt-5 border-t border-slate-800/50 pt-4 flex flex-col items-center">
            <p className="text-slate-500 text-[10px] uppercase tracking-wider mb-2">
              For Testing / Quick Review
            </p>
            <button
              id="quick-fill-passcode"
              type="button"
              onClick={handleQuickFill}
              className="px-4 py-1.5 bg-slate-950 text-emerald-400 hover:text-emerald-300 border border-slate-800 hover:border-emerald-500/50 rounded-full text-xs font-mono transition-all duration-200 shadow-inner"
            >
              Auto-Fill: <span className="font-bold underline">ROHIT2</span>
            </button>
          </div>
        </motion.div>

        {/* Footer Support Info */}
        <p className="mt-8 text-slate-500 text-xs">
          © {new Date().getFullYear()} Gyan Vistar Coaching Centre. All rights reserved.<br/>
          <span className="text-slate-600 mt-1 block">Designed as a high-performance Android Hybrid App</span>
        </p>
      </motion.div>
    </div>
  );
};
export default PasscodeLock;
