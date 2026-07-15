/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Lock, Mail, User, Phone, CheckCircle2, Award, ShieldAlert, KeyRound } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Auth: React.FC = () => {
  const { user, signIn, signUp } = useShop();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Redirect to account if already authenticated
  useEffect(() => {
    if (user) {
      const redirect = searchParams.get('redirect') || '/account';
      navigate(redirect);
    }
  }, [user, navigate, searchParams]);

  const [isSignUp, setIsSignUp] = useState(searchParams.get('mode') === 'signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (isSignUp) {
      if (fullName && email && phone && password) {
        signUp(fullName, email, phone, password);
        // Toast triggered in context, useEffect redirects
      } else {
        setErrorMessage('Please fill in all details.');
      }
    } else {
      if (email && password) {
        const success = signIn(email, password);
        if (!success) {
          setErrorMessage('Invalid credentials. Hint: use ananya@example.com / password123');
        }
      } else {
        setErrorMessage('Please input email and password.');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans animate-fade-in" id="auth-portal-view">
      
      {/* Visual Two-Column Card */}
      <div className="max-w-4xl mx-auto bg-white border border-soft-beige rounded-3xl overflow-hidden shadow-md grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Column: Premium brand asset & badges */}
        <div className="bg-charcoal text-ivory p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Golden Pattern Background overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C6A15B_1.5px,transparent_1.5px)] [background-size:16px_16px]"></div>
          
          <div className="relative z-10 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-mid">AUREVAA JEWELS ROYAL CLUB</span>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-wide leading-tight">Unlock Golden Privileges</h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Join the exclusive Aurevaa Circle to earn loyalty reward points on every carat purchased, get customized boutique designs, and gain priority invitations to our bridal fashion showcases.
              </p>
            </div>
          </div>

          {/* Luxury benefits */}
          <div className="relative z-10 space-y-4 pt-12 text-xs text-gray-300">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-gold-mid flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-ivory">Complimentary Insured Shipping</p>
                <p className="text-[11px] text-gray-400">Zero shipping or transit insurance fees nationwide.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-gold-mid flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-ivory">Priority Bespoke Consultations</p>
                <p className="text-[11px] text-gray-400">Talk to our design directors or gemologists live anytime.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-gold-mid flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-ivory">Extended 15-Day Return Privileges</p>
                <p className="text-[11px] text-gray-400">Double return durations for registered buyers.</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-10 text-[10px] text-gray-500 border-t border-gray-800 flex items-center gap-1.5 font-light">
            <Award className="w-4.5 h-4.5 text-gold-mid" /> Fully BIS hallmarked gold & IGI certified diamonds.
          </div>

        </div>

        {/* Right Column: Interaction form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          
          {/* Header togglers */}
          <div className="flex justify-between items-baseline mb-6">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-charcoal">
              {isSignUp ? 'Begin Royal Circle journey' : 'Secure Member Login'}
            </h4>
          </div>

          {/* Helper notice */}
          {!isSignUp && (
            <div className="bg-ivory border border-gold-mid/10 p-3 rounded-2xl text-[11px] text-gold-dark mb-4 leading-relaxed flex gap-2">
              <KeyRound className="w-4.5 h-4.5 text-gold-mid flex-shrink-0 mt-0.5" />
              <p>
                <strong>Quick Demo Login:</strong> Use <span className="font-bold underline text-maroon">ananya@example.com</span> and password <span className="font-bold underline text-maroon">password123</span>
              </p>
            </div>
          )}

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3 rounded-xl text-xs flex items-center gap-2 mb-4">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <p>{errorMessage}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {isSignUp && (
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Full Name</label>
                <div className="relative">
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full bg-ivory border border-soft-beige focus:border-gold-mid rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-charcoal focus:outline-none font-sans"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                </div>
              </div>
            )}

            <div>
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full bg-ivory border border-soft-beige focus:border-gold-mid rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-charcoal focus:outline-none font-sans"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Mobile Number</label>
                <div className="relative">
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full bg-ivory border border-soft-beige focus:border-gold-mid rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-charcoal focus:outline-none font-sans"
                  />
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                </div>
              </div>
            )}

            <div>
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Password</label>
              <div className="relative">
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-ivory border border-soft-beige focus:border-gold-mid rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-charcoal focus:outline-none font-sans"
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Remember & forgot */}
            {!isSignUp && (
              <div className="flex justify-between items-center text-[11px] text-gray-500 font-sans">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="accent-maroon rounded border-gray-300 w-3.5 h-3.5" />
                  <span>Remember me</span>
                </label>
                <button type="button" onClick={() => setEmail('ananya@example.com')} className="hover:text-gold-mid transition">Forgot Password?</button>
              </div>
            )}

            {/* CTA */}
            <div className="pt-4">
              <button 
                type="submit"
                className="w-full bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3.5 rounded-xl transition shadow"
              >
                {isSignUp ? 'REGISTER ACCOUNT' : 'SECURE SIGN IN'}
              </button>
            </div>

          </form>

          {/* Toggle link */}
          <div className="mt-6 text-center text-xs text-gray-500">
            {isSignUp ? (
              <p>Already have an account? <button onClick={() => setIsSignUp(false)} className="text-gold-dark font-bold hover:underline">Secure Sign In</button></p>
            ) : (
              <p>New to Aurevaa Jewels? <button onClick={() => setIsSignUp(true)} className="text-gold-dark font-bold hover:underline">Register Royal Circle Account</button></p>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
