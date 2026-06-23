'use client';

import React, { useState } from 'react';
import { supabase } from '@/utils/supabaseClient';
import { useRouter } from 'next/navigation';
import { Droplet, Mail, Lock, LogIn, AlertCircle, UserPlus, User } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMsg(null);

    if (isSignUp) {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username: username || email.split('@')[0],
          }
        }
      });
      if (signUpError) {
        setError(signUpError.message || "Erreur lors de l'inscription.");
      } else {
        setSuccessMsg("Compte créé avec succès ! Vous pouvez maintenant vous connecter.");
        setIsSignUp(false); // Basculer sur la connexion
      }
      setLoading(false);
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError("Identifiants incorrects. Veuillez réessayer.");
        setLoading(false);
      } else {
        router.push('/');
      }
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-surface">
      {/* Left side: branding/illustration */}
      <div className="hidden md:flex md:w-1/2 bg-secondary p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-[#4fdbc8] opacity-20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl text-secondary shadow-lg">
            <Droplet className="w-7 h-7 fill-current" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">Gestion-fac</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-extrabold text-white leading-tight mb-6">
            L'infrastructure de l'eau, gérée intelligemment.
          </h1>
          <p className="text-white/80 text-lg font-medium leading-relaxed">
            Connectez-vous pour accéder à votre tableau de bord financier, gérer vos compteurs en temps réel et suivre les encaissements FCFA.
          </p>
        </div>

        <div className="relative z-10 text-white/60 text-xs font-bold uppercase tracking-widest font-mono">
          © 2026 Gestion-fac Utilities Ltd.
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-24 bg-surface-container-lowest">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <div className="md:hidden w-12 h-12 bg-secondary flex items-center justify-center rounded-xl text-white shadow-lg mx-auto mb-6">
              <Droplet className="w-7 h-7 fill-current" />
            </div>
            <h2 className="text-3xl font-extrabold text-on-surface">
              {isSignUp ? "Créer un compte" : "Bon retour !"}
            </h2>
            <p className="text-on-surface-variant font-medium mt-2">
              {isSignUp ? "Enregistrez-vous pour accéder au tableau de bord." : "Veuillez entrer vos identifiants administrateur."}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6 mt-8">
            {error && (
              <div className="p-4 bg-error-container/30 border border-error/50 rounded-xl flex items-start gap-3 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" />
                <p className="text-sm font-bold text-error">{error}</p>
              </div>
            )}
            {successMsg && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3 animate-fade-in">
                <div className="w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</div>
                <p className="text-sm font-bold text-green-700">{successMsg}</p>
              </div>
            )}

            <div className="space-y-4">
              {isSignUp && (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    Nom d'utilisateur
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
                    <input
                      type="text"
                      required={isSignUp}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-surface border border-outline-variant/60 px-4 py-3 pl-12 rounded-xl focus:ring-2 focus:ring-secondary/30 outline-none transition-all font-medium placeholder:text-on-surface-variant/50"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Adresse e-mail
                </label>
                <div className="relative">
                  <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gestion-fac.io"
                    className="w-full bg-surface border border-outline-variant/60 px-4 py-3 pl-12 rounded-xl focus:ring-2 focus:ring-secondary/30 outline-none transition-all font-medium placeholder:text-on-surface-variant/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    Mot de passe
                  </label>
                  {!isSignUp && (
                    <a href="#" className="text-xs font-bold text-secondary hover:underline">Oublié ?</a>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-surface border border-outline-variant/60 px-4 py-3 pl-12 rounded-xl focus:ring-2 focus:ring-secondary/30 outline-none transition-all font-medium placeholder:text-on-surface-variant/50"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-secondary text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  {isSignUp ? <UserPlus className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                  {isSignUp ? "S'inscrire" : "Connexion"}
                </>
              )}
            </button>
            
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError(null);
                  setSuccessMsg(null);
                }}
                className="text-xs font-bold text-on-surface-variant hover:text-secondary transition-colors"
              >
                {isSignUp ? "Vous avez déjà un compte ? Se connecter" : "Pas de compte administrateur ? S'inscrire"}
              </button>
            </div>
          </form>

          {/* Test credentials banner */}
          <div className="mt-8 p-5 bg-surface-container rounded-xl border border-outline-variant/50">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Mode Démo</h4>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              Vous pouvez maintenant cliquer sur le lien "Pas de compte administrateur ? S'inscrire" ci-dessus pour créer directement votre utilisateur de test.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
