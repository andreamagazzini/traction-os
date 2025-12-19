'use client';

import { useState } from 'react';
import { Button, Input, Textarea, useToast } from './ui';
import { createBookedCall } from '@/lib/db';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookCallModal({ isOpen, onClose }: BookCallModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setLoading(true);
    try {
      await createBookedCall({ name, email, message });
      showToast('Call request submitted! We\'ll be in touch soon.', 'success');
      onClose();
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      showToast('Failed to submit request', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-british-green mb-2">Book a Discovery Call</h2>
        <p className="text-gray-600 mb-6">Let&apos;s discuss how Traction OS can help systematize your revenue operations.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" />
          <Textarea label="What would you like to discuss?" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your current challenges..." />
          <Button type="submit" className="w-full" loading={loading}>Request Call</Button>
        </form>
      </div>
    </div>
  );
}
