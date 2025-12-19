'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Input, Alert } from '@/components/ui';
import { createUser, setCurrentUser } from '@/lib/db';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState<'founder' | 'leader'>('founder');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const user = await createUser({ name, email, password, companyName, role });
      await setCurrentUser(user.id);
      router.push('/app');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Image src="/LXD Logo Dark.png" alt="LXD" width={48} height={48} />
            <span className="font-bold text-2xl text-british-green">Traction OS</span>
          </Link>
          <h1 className="text-3xl font-bold text-british-green mb-2">Create your account</h1>
          <p className="text-bistro-brown/70">Start systematizing your revenue ops</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {error && <Alert variant="error" className="mb-4">{error}</Alert>}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Smith"
              required
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Input
              label="Company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Acme Inc"
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-bistro-brown mb-2">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('founder')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    role === 'founder' ? 'border-copper bg-copper/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-semibold text-british-green">Founder</p>
                  <p className="text-xs text-bistro-brown/70">Early-stage startup</p>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('leader')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    role === 'leader' ? 'border-copper bg-copper/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-semibold text-british-green">Leader</p>
                  <p className="text-xs text-bistro-brown/70">Larger organization</p>
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" loading={loading}>
              Create account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-bistro-brown/70">
              Already have an account?{' '}
              <Link href="/login" className="text-copper font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
