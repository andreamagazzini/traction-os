'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Input, Alert } from '@/components/ui';
import { getUserByEmail, setCurrentUser } from '@/lib/db';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await getUserByEmail(email);
      if (!user || user.password !== password) {
        setError('Invalid email or password');
        setLoading(false);
        return;
      }
      await setCurrentUser(user.id);
      router.push('/app');
    } catch {
      setError('Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Image src="/LXD Logo Dark.png" alt="LXD" width={48} height={48} />
            <span className="font-bold text-2xl text-british-green">Traction OS</span>
          </Link>
          <h1 className="text-3xl font-bold text-british-green mb-2">Welcome back</h1>
          <p className="text-bistro-brown/70">Sign in to continue to your dashboard</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {error && <Alert variant="error" className="mb-4">{error}</Alert>}
          
          <form onSubmit={handleSubmit} className="space-y-4">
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
            <Button type="submit" className="w-full" loading={loading}>
              Sign in
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-bistro-brown/70">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-copper font-medium hover:underline">
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-center text-bistro-brown/50 mb-3">Test accounts:</p>
            <div className="text-xs text-bistro-brown/70 space-y-1">
              <p><strong>Founder:</strong> founder@example.com / password123</p>
              <p><strong>Leader:</strong> leader@example.com / password123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
