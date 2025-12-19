'use client';

import { useState, useEffect } from 'react';
import { Button, Input, Textarea, Card, CardHeader, CardTitle, CardContent, Badge, useToast } from '@/components/ui';
import { getCurrentUser, createLeadSearch, generateMockLeads, Lead, User } from '@/lib/db';

const STEPS = [
  { id: 1, title: 'Organization', description: 'Define your target organization' },
  { id: 2, title: 'Individual', description: 'Define your target persona' },
  { id: 3, title: 'Pain Point', description: 'What problem do you solve?' },
  { id: 4, title: 'Customers', description: 'Share existing customers' },
];

export default function LeadWorkflowPage() {
  const [user, setUser] = useState<User | null>(null);
  const [step, setStep] = useState(1);
  const [icpOrg, setIcpOrg] = useState('');
  const [icpIndividual, setIcpIndividual] = useState('');
  const [painPoint, setPainPoint] = useState('');
  const [existingCustomers, setExistingCustomers] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ valueProp: string; leads: Lead[] } | null>(null);
  const [saved, setSaved] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setSaved(false);
    setResults(null);

    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 1500));

    // TODO: Replace with real AI API call
    const isFounder = user.role === 'founder';
    const valueProp = isFounder
      ? `For ${icpOrg} companies struggling with ${painPoint}, ${user.companyName} provides an AI-powered system that transforms scattered GTM efforts into predictable, scalable pipeline growth. By systematizing your outbound motion, you can focus on closing deals instead of chasing leads.`
      : `For ${icpOrg} organizations facing ${painPoint}, ${user.companyName} delivers strategic validation frameworks and board-ready business cases. Our approach provides the external expertise and credibility needed to secure buy-in and accelerate your initiative.`;

    const leads = generateMockLeads(user.role);

    setResults({ valueProp, leads });
    setLoading(false);
  };

  const handleSave = async () => {
    if (!user || !results) return;

    try {
      await createLeadSearch({
        userId: user.id,
        icpOrg,
        icpIndividual,
        painPoint,
        existingCustomers,
        valueProp: results.valueProp,
        leads: results.leads,
      });
      setSaved(true);
      showToast('Lead list saved successfully!', 'success');
    } catch {
      showToast('Failed to save', 'error');
    }
  };

  const isFounder = user?.role === 'founder';

  return (
    <div>
      <h1 className="text-3xl font-bold text-british-green mb-2">Get Leads in Your ICP</h1>
      <p className="text-bistro-brown/70 mb-8">
        {isFounder 
          ? 'Define your ideal customer and get targeted accounts to fuel your outbound motion.'
          : 'Identify strategic targets that align with your innovation initiative.'}
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Define Your ICP</CardTitle>
            {/* Step indicator */}
            <div className="flex items-center gap-2 mt-4">
              {STEPS.map((s, i) => (
                <div key={s.id} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    step === s.id 
                      ? 'bg-copper text-white' 
                      : step > s.id 
                        ? 'bg-mint text-white' 
                        : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > s.id ? '✓' : s.id}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`w-8 h-0.5 ${step > s.id ? 'bg-mint' : 'bg-gray-200'}`} />
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-bistro-brown/60 mt-2">
              Step {step}: {STEPS[step - 1].description}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {step === 1 && (
                <Textarea
                  label="ICP Organization Description"
                  placeholder="Industry, company size, region, stage... e.g., 'B2B SaaS companies, 10-50 employees, Series A, North America'"
                  value={icpOrg}
                  onChange={(e) => setIcpOrg(e.target.value)}
                  rows={5}
                />
              )}
              {step === 2 && (
                <Textarea
                  label="ICP Individual Description"
                  placeholder="Job titles, seniority, department... e.g., 'VP Sales, Head of Revenue, CRO'"
                  value={icpIndividual}
                  onChange={(e) => setIcpIndividual(e.target.value)}
                  rows={5}
                />
              )}
              {step === 3 && (
                <Textarea
                  label="Main Pain Point"
                  placeholder="What problem do you solve? e.g., 'Struggling to scale outbound without hiring more SDRs'"
                  value={painPoint}
                  onChange={(e) => setPainPoint(e.target.value)}
                  rows={5}
                />
              )}
              {step === 4 && (
                <Textarea
                  label="Existing Customers or Near-Fit Conversations (3-5)"
                  placeholder="List company names or brief descriptions... e.g., 'TechFlow Inc, SalesBoost, DataPipe Co'"
                  value={existingCustomers}
                  onChange={(e) => setExistingCustomers(e.target.value)}
                  rows={5}
                />
              )}
              
              <div className="flex gap-3 pt-2">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                    ← Back
                  </Button>
                )}
                {step < 4 ? (
                  <Button 
                    type="button" 
                    onClick={() => setStep(step + 1)} 
                    className="flex-1"
                    disabled={
                      (step === 1 && !icpOrg) ||
                      (step === 2 && !icpIndividual) ||
                      (step === 3 && !painPoint)
                    }
                  >
                    Next →
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="flex-1" 
                    loading={loading}
                    disabled={!existingCustomers}
                  >
                    {loading ? 'Generating leads...' : 'Generate Lead List'}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        <div>
          {loading && (
            <Card className="animate-pulse">
              <CardContent>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
                <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
              </CardContent>
            </Card>
          )}

          {results && (
            <div className="space-y-4">
              <Card className="border-2 border-copper/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Value Proposition</CardTitle>
                    <Badge variant="copper">AI Generated</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-bistro-brown leading-relaxed">{results.valueProp}</p>
                </CardContent>
              </Card>

              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-british-green">Target Accounts ({results.leads.length})</h3>
                <Button onClick={handleSave} disabled={saved} variant={saved ? 'ghost' : 'primary'} size="sm">
                  {saved ? '✓ Saved' : 'Save Lead List'}
                </Button>
              </div>

              <div className="grid gap-3">
                {results.leads.map((lead, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="py-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-bold text-british-green">{lead.companyName}</h4>
                          <p className="text-sm text-copper font-medium">{lead.contactName} · {lead.contactTitle}</p>
                          <p className="text-sm text-bistro-brown/70 mb-2">{lead.description}</p>
                          <p className="text-sm text-bistro-brown"><strong>Why fit:</strong> {lead.whyFit}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge variant="success" className="shrink-0">{lead.personaNote}</Badge>
                          <Button size="sm" variant="outline" onClick={() => setSelectedLead(lead)}>
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {!loading && !results && (
            <Card className="border-dashed border-2 border-gray-200">
              <CardContent className="py-12 text-center">
                <p className="text-bistro-brown/50">Fill out the form and generate your lead list</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Lead Details Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedLead(null)} />
          <div className="relative bg-white rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelectedLead(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <h2 className="text-2xl font-bold text-british-green mb-1">{selectedLead.companyName}</h2>
            <p className="text-bistro-brown/70 mb-4">{selectedLead.description}</p>
            
            <div className="space-y-4">
              <div className="bg-ivory rounded-xl p-4">
                <h3 className="font-bold text-british-green mb-2">Contact</h3>
                <p className="text-bistro-brown">{selectedLead.contactName}</p>
                <p className="text-sm text-copper">{selectedLead.contactTitle}</p>
                {selectedLead.linkedinUrl && (
                  <a href={selectedLead.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-mint hover:underline mt-1 inline-block">
                    LinkedIn Profile →
                  </a>
                )}
              </div>
              
              <div className="bg-ivory rounded-xl p-4">
                <h3 className="font-bold text-british-green mb-2">Company Details</h3>
                <p className="text-sm text-bistro-brown leading-relaxed">{selectedLead.companyDetails}</p>
                <a href={selectedLead.companyWebsite} target="_blank" rel="noopener noreferrer" className="text-sm text-mint hover:underline mt-2 inline-block">
                  {selectedLead.companyWebsite} →
                </a>
              </div>
              
              <div className="bg-ivory rounded-xl p-4">
                <h3 className="font-bold text-british-green mb-2">Why They Fit</h3>
                <p className="text-sm text-bistro-brown">{selectedLead.whyFit}</p>
                <Badge variant="success" className="mt-2">{selectedLead.personaNote}</Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
