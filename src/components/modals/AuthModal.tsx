import React, { useState } from 'react';
import { User } from '../../types';
import { X, Lock, Mail, User as UserIcon, Sparkles } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [tab, setTab] = useState<'signin' | 'register'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all required credentials.');
      return;
    }

    if (tab === 'register' && !name) {
      setError('Please enter your full name.');
      return;
    }

    const loggedUser: User = {
      name: tab === 'register' ? name : (email.split('@')[0] || 'Client'),
      email,
      isLoggedIn: true,
      role: 'Client'
    };

    onLogin(loggedUser);
    onClose();
  };

  const handleQuickDemoLogin = () => {
    const demoUser: User = {
      name: 'Anany Kayal',
      email: 'thedigitalguruji26@gmail.com',
      isLoggedIn: true,
      role: 'Founder & Client'
    };
    onLogin(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-white px-2 py-1 rounded-lg border border-neutral-300 flex items-center justify-center">
              <img
                src="/logo.jpg"
                alt="The Digital GuruJi Logo"
                className="h-6 w-auto object-contain rounded"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Client Portal
            </span>
          </div>
          <button
            onClick={onClose}
            id="close-auth-modal-btn"
            className="p-1 rounded text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-neutral-800">
          <button
            onClick={() => { setTab('signin'); setError(''); }}
            id="auth-tab-signin"
            className={`flex-1 py-3 text-xs font-bold transition-all ${
              tab === 'signin'
                ? 'bg-neutral-900 text-white border-b-2 border-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setTab('register'); setError(''); }}
            id="auth-tab-register"
            className={`flex-1 py-3 text-xs font-bold transition-all ${
              tab === 'register'
                ? 'bg-neutral-900 text-white border-b-2 border-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-2.5 bg-red-950/60 border border-red-800 text-red-300 text-xs rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {tab === 'register' && (
              <div>
                <label className="block text-xs text-neutral-300 font-medium mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                  <input
                    type="text"
                    placeholder="Anany Kayal"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                    id="auth-name-input"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs text-neutral-300 font-medium mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                <input
                  type="email"
                  required
                  placeholder="thedigitalguruji26@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                  id="auth-email-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-neutral-300 font-medium mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                  id="auth-password-input"
                />
              </div>
            </div>

            <button
              type="submit"
              id="auth-submit-btn"
              className="w-full py-2.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all shadow-lg"
            >
              {tab === 'signin' ? 'Sign In to Portal' : 'Create Client Account'}
            </button>
          </form>

          <div className="relative py-2 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-800" />
            </div>
            <span className="relative bg-neutral-950 px-2 text-[10px] text-neutral-500 font-mono">
              OR QUICK DEMO
            </span>
          </div>

          <button
            onClick={handleQuickDemoLogin}
            id="auth-quick-demo-btn"
            className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-semibold rounded-lg transition-all flex items-center justify-center space-x-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Auto Sign-In as Client Demo</span>
          </button>
        </div>

      </div>
    </div>
  );
};
