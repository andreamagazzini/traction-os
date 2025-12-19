'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Badge, useToast } from '@/components/ui';
import { getCurrentUser, updateUser, User } from '@/lib/db';

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState<'founder' | 'leader'>('founder');
  const { showToast } = useToast();

  useEffect(() => {
    async function load() {
      const u = await getCurrentUser();
      if (u) {
        setUser(u);
        setCompanyName(u.companyName);
        setRole(u.role);
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const updated = await updateUser(user.id, { companyName, role });
      if (updated) {
        setUser(updated);
        showToast('Profile updated successfully!', 'success');
      }
    } catch {
      showToast('Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-4 border-copper border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-british-green mb-2">Profile Settings</h1>
      <p className="text-bistro-brown/70 mb-8">Manage your account and preferences</p>

      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-bistro-brown mb-1">Name</label>
              <p className="text-lg text-british-green">{user.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-bistro-brown mb-1">Email</label>
              <p className="text-lg text-british-green">{user.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-bistro-brown mb-1">Member since</label>
              <p className="text-bistro-brown/70">
                {new Date(user.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Company & Persona</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            
            <div>
              <label className="block text-sm font-medium text-bistro-brown mb-2">Persona Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('founder')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    role === 'founder' ? 'border-copper bg-copper/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-british-green">Founder</p>
                    {role === 'founder' && <Badge variant="copper">Current</Badge>}
                  </div>
                  <p className="text-xs text-bistro-brown/70">
                    Focus on GTM systematization, deal flow, and outbound motion
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('leader')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    role === 'leader' ? 'border-copper bg-copper/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-british-green">Leader</p>
                    {role === 'leader' && <Badge variant="copper">Current</Badge>}
                  </div>
                  <p className="text-xs text-bistro-brown/70">
                    Focus on strategic validation, reporting, and board justification
                  </p>
                </button>
              </div>
            </div>

            <Button onClick={handleSave} loading={saving}>
              Save Changes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
