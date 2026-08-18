'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Surface } from '@/components/ui/Surface';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Veuillez remplir tous les champs.'); return; }
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-ink-base flex">
      {/* Left — brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 ambient-ember" />
        <div className="absolute inset-0 ambient-saffron" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ember-deep to-ember-bright flex items-center justify-center glow-ember-lg">
              <span className="font-display text-cream-50 text-xl font-bold">B</span>
            </div>
            <span className="font-display text-xl font-semibold text-cream-100">BB Food</span>
          </div>

          <div className="max-w-md">
            <h1 className="font-display text-4xl font-semibold text-cream-100 leading-[1.15] tracking-tight">
              Gérez votre restaurant comme une{' '}
              <span className="text-gradient-ember">marque premium</span>.
            </h1>
            <p className="text-body-lg text-cream-400 mt-6 leading-relaxed">
              Commandes, menu, livreurs et analytics — un seul espace conçu pour la vitesse et la clarté.
            </p>
          </div>

          <p className="text-caption text-cream-600">
            © 2026 BB Food · Fait pour les restaurateurs exigeants
          </p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-[400px] animate-enter">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ember-deep to-ember-bright flex items-center justify-center glow-ember">
              <span className="font-display text-cream-50 text-lg font-bold">B</span>
            </div>
            <span className="font-display text-lg font-semibold text-cream-100">BB Food</span>
          </div>

          <div className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-cream-100">Bon retour</h2>
            <p className="text-body text-cream-500 mt-2">Connectez-vous à votre espace restaurant.</p>
          </div>

          <Surface variant="elevated" padding="lg" className="animate-enter animate-enter-delay-1">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Adresse email"
                type="email"
                placeholder="admin@bbfood.fr"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />

              <Input
                label="Mot de passe"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
                rightIcon={
                  <button type="button" onClick={() => setShowPass(!showPass)} className="text-cream-500 hover:text-cream-300 transition-colors">
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                }
              />

              {error && (
                <div className="bg-danger/10 border border-danger/20 rounded-lg px-4 py-3">
                  <p className="text-caption text-danger">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                fullWidth
                rightIcon={!loading ? <ArrowRight size={16} /> : undefined}
              >
                Se connecter
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
              <p className="text-caption text-cream-500 text-center">
                Accès réservé aux gestionnaires.{' '}
                <a href="mailto:support@bbfood.fr" className="text-ember-bright hover:underline font-medium">
                  Support
                </a>
              </p>
            </div>
          </Surface>
        </div>
      </div>
    </div>
  );
}
