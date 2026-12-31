import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, LogIn, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext/AuthContext';
import { MamioLogo } from '../../components/common/MamioLogo';
import { usePageMeta } from '../../hooks/usePageMeta';

export const LoginPage: React.FC = () => {
  usePageMeta('Customer Login (Demo)', 'Sign in to your frontend demonstration Mamio family account.');

  const { loginDemo } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('parent.demo@mamio.example');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginDemo(email);
    navigate('/account');
  };

  return (
    <div className="min-h-screen surface-storybook-sky pt-28 pb-24 flex items-center">
      <div className="mx-auto w-full max-w-md px-6">
        <div className="story-card rounded-[2.25rem] p-8 sm:p-10">
          <div className="flex justify-center mb-6">
            <MamioLogo size="md" />
          </div>
          <div className="text-center">
            <span className="editorial-kicker text-fantasy-teal">Frontend Demo Login</span>
            <h1 className="mt-2 font-display text-4xl font-semibold text-fantasy-teal-deep">
              Welcome Back
            </h1>
            <p className="mt-2 text-xs text-fantasy-ink/65">
              Sign in locally to preview the Mamio Account Dashboard, Order History, and Order Tracking.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                Password (Demo Input)
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-story-blue w-full"
            >
              <LogIn className="h-4 w-4" />
              Sign In (Demo Mode)
            </button>
          </form>

          <div className="mt-6 space-y-3 border-t border-fantasy-teal/10 pt-5 text-center text-xs text-fantasy-ink/70">
            <p>
              New to Mamio Town?{' '}
              <Link to="/register" className="font-semibold text-fantasy-teal hover:underline">
                Create a Demo Account
              </Link>
            </p>
            <Link
              to="/checkout"
              className="inline-flex items-center gap-1.5 font-semibold text-fantasy-teal-deep hover:text-fantasy-teal"
            >
              Or continue with Guest Checkout <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-fantasy-ink/50 pt-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Stored locally in browser only • No server authentication
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
