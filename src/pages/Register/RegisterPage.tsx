import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext/AuthContext';
import { MamioLogo } from '../../components/common/MamioLogo';
import { usePageMeta } from '../../hooks/usePageMeta';

export const RegisterPage: React.FC = () => {
  usePageMeta('Create Account (Demo)', 'Register a local demonstration customer account for MAMIO.');

  const { registerDemo } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerDemo({ name, email, phone });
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
            <span className="editorial-kicker text-fantasy-teal">Optional Registration Demo</span>
            <h1 className="mt-2 font-display text-4xl font-semibold text-fantasy-teal-deep">
              Join Mamio Town
            </h1>
            <p className="mt-2 text-xs text-fantasy-ink/65">
              Create a frontend demonstration profile to view saved details and simulated order history.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Parent / Family Name"
                className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="reg-phone" className="block text-xs font-semibold uppercase tracking-wider text-fantasy-ink/70 mb-1.5">
                Phone (Optional Demo)
              </label>
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98000 00000"
                className="w-full rounded-xl border border-fantasy-teal/20 bg-fantasy-ivory/40 px-4 py-2.5 text-sm focus:border-fantasy-teal focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-story-red w-full"
            >
              <UserPlus className="h-4 w-4" />
              Create Demo Account
            </button>
          </form>

          <p className="mt-6 border-t border-fantasy-teal/10 pt-5 text-center text-xs text-fantasy-ink/70">
            Already have a demo profile?{' '}
            <Link to="/login" className="font-semibold text-fantasy-teal hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
