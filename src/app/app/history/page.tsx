'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui';
import { getCurrentUser, listLeadSearchesByUser, LeadSearch, User } from '@/lib/db';

export default function HistoryPage() {
  const [user, setUser] = useState<User | null>(null);
  const [searches, setSearches] = useState<LeadSearch[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const u = await getCurrentUser();
      if (u) {
        setUser(u);
        const s = await listLeadSearchesByUser(u.id);
        setSearches(s.sort((a, b) => b.createdAt - a.createdAt));
      }
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-4 border-copper border-t-transparent rounded-full" />
      </div>
    );
  }

  const isFounder = user?.role === 'founder';

  return (
    <div>
      <h1 className="text-3xl font-bold text-british-green mb-2">Search History</h1>
      <p className="text-bistro-brown/70 mb-8">
        {isFounder 
          ? 'Review your past ICP searches and generated lead lists.'
          : 'Track your strategic target identification efforts.'}
      </p>

      {searches.length === 0 ? (
        <Card className="border-dashed border-2 border-gray-200">
          <CardContent className="py-12 text-center">
            <p className="text-bistro-brown/50 mb-4">No searches yet</p>
            <Button onClick={() => window.location.href = '/app'}>Create your first lead list</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {searches.map((search) => (
            <Card key={search.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{search.icpOrg.slice(0, 60)}...</CardTitle>
                    <p className="text-sm text-bistro-brown/60 mt-1">
                      {new Date(search.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <Badge variant="copper">{search.leads.length} leads</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-bistro-brown/70 mb-4">
                  <p><strong>Pain point:</strong> {search.painPoint}</p>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(expanded === search.id ? null : search.id)}
                >
                  {expanded === search.id ? 'Hide details ↑' : 'View details ↓'}
                </Button>

                {expanded === search.id && (
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-fade-in">
                    <div className="bg-copper/5 p-4 rounded-lg">
                      <h4 className="font-semibold text-british-green mb-2">Value Proposition</h4>
                      <p className="text-sm text-bistro-brown">{search.valueProp}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-british-green mb-3">Generated Leads</h4>
                      <div className="grid gap-2">
                        {search.leads.map((lead, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-british-green">{lead.companyName}</p>
                              <p className="text-xs text-bistro-brown/60">{lead.description}</p>
                            </div>
                            <Badge variant="success" className="text-xs">{lead.personaNote}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
