/**
 * Lead Generation Dashboard
 * Daily prompt interface for lead discovery
 * Shows lead statistics, recent leads, and outreach status
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface LeadStats {
  total: number;
  hot: number;
  warm: number;
  cold: number;
  averageScore: string;
}

interface DiscoveryResult {
  success: boolean;
  message: string;
  stats: {
    discovered: number;
    deduplicated: number;
    scored: number;
    hot: number;
    warm: number;
    cold: number;
    averageScore: string;
    outreachSent: number;
    outreachFailed: number;
  };
}

export default function Dashboard() {
  const [niche, setNiche] = useState('');
  const [location, setLocation] = useState('');
  const [customKeywords, setCustomKeywords] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiscoveryResult | null>(null);
  const [error, setError] = useState('');

  const handleDiscovery = async () => {
    if (!niche || !location) {
      setError('Please fill in niche and location');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/lead-generation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niche,
          location,
          customKeywords: customKeywords ? customKeywords.split(',').map(k => k.trim()) : [],
        }),
      });

      const data = await response.json();
      setResult(data);

      if (!data.success) {
        setError(data.message || 'Lead discovery failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🚀 Lead Generation Engine</h1>
          <p className="text-slate-400">Mirai Honō - AI Automation Lead Discovery System</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Discovery Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <h2 className="text-xl font-semibold text-white mb-4">📍 Daily Discovery Prompt</h2>

              <div className="space-y-4">
                {/* Niche Input */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Niche / Industry
                  </label>
                  <Input
                    placeholder="e.g., HVAC, Marketing Agencies, E-commerce"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                {/* Location Input */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Location / Region
                  </label>
                  <Input
                    placeholder="e.g., US, UK, Canada, Australia, GCC"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                {/* Custom Keywords */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Custom Keywords (optional)
                  </label>
                  <Textarea
                    placeholder="e.g., hiring, scaling, automation, chatbot (comma-separated)"
                    value={customKeywords}
                    onChange={(e) => setCustomKeywords(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white h-24"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-900/30 border border-red-700 rounded text-red-300 text-sm">
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  onClick={handleDiscovery}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2"
                >
                  {loading ? '🔍 Discovering...' : '🔍 Start Discovery'}
                </Button>
              </div>
            </Card>
          </div>

          {/* Right: Results */}
          <div className="lg:col-span-2">
            {result ? (
              <Tabs defaultValue="stats" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-700">
                  <TabsTrigger value="stats">📊 Stats</TabsTrigger>
                  <TabsTrigger value="hot">🔥 Hot Leads</TabsTrigger>
                  <TabsTrigger value="warm">🌡 Warm Leads</TabsTrigger>
                </TabsList>

                {/* Stats Tab */}
                <TabsContent value="stats" className="space-y-4">
                  <Card className="p-6 bg-slate-800 border-slate-700">
                    <h3 className="text-lg font-semibold text-white mb-4">Lead Summary</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-700 p-4 rounded">
                        <p className="text-slate-400 text-sm">Total Discovered</p>
                        <p className="text-3xl font-bold text-white">{result.stats.discovered}</p>
                      </div>

                      <div className="bg-slate-700 p-4 rounded">
                        <p className="text-slate-400 text-sm">After Dedup</p>
                        <p className="text-3xl font-bold text-white">{result.stats.deduplicated}</p>
                      </div>

                      <div className="bg-red-900/30 border border-red-700 p-4 rounded">
                        <p className="text-red-300 text-sm">🔥 Hot Leads</p>
                        <p className="text-3xl font-bold text-red-300">{result.stats.hot}</p>
                      </div>

                      <div className="bg-orange-900/30 border border-orange-700 p-4 rounded">
                        <p className="text-orange-300 text-sm">🌡 Warm Leads</p>
                        <p className="text-3xl font-bold text-orange-300">{result.stats.warm}</p>
                      </div>

                      <div className="bg-blue-900/30 border border-blue-700 p-4 rounded">
                        <p className="text-blue-300 text-sm">❄ Cold Leads</p>
                        <p className="text-3xl font-bold text-blue-300">{result.stats.cold}</p>
                      </div>

                      <div className="bg-slate-700 p-4 rounded">
                        <p className="text-slate-400 text-sm">Avg Score</p>
                        <p className="text-3xl font-bold text-white">{result.stats.averageScore}</p>
                      </div>
                    </div>

                    <div className="mt-4 p-4 bg-green-900/30 border border-green-700 rounded">
                      <p className="text-green-300 text-sm">✅ Outreach Sent</p>
                      <p className="text-2xl font-bold text-green-300">{result.stats.outreachSent}</p>
                    </div>
                  </Card>
                </TabsContent>

                {/* Hot Leads Tab */}
                <TabsContent value="hot">
                  <Card className="p-6 bg-slate-800 border-slate-700">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      🔥 Hot Leads ({result.stats.hot})
                    </h3>
                    <p className="text-slate-400 text-sm">
                      These leads are actively looking for solutions or showing high buying intent
                    </p>
                  </Card>
                </TabsContent>

                {/* Warm Leads Tab */}
                <TabsContent value="warm">
                  <Card className="p-6 bg-slate-800 border-slate-700">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      🌡 Warm Leads ({result.stats.warm})
                    </h3>
                    <p className="text-slate-400 text-sm">
                      These leads have clear pain points but haven't expressed active interest yet
                    </p>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card className="p-12 bg-slate-800 border-slate-700 text-center">
                <p className="text-slate-400 text-lg">
                  👈 Enter your discovery criteria and click "Start Discovery" to begin
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">🔍 Discovery Sources</h3>
            <ul className="text-slate-400 text-sm space-y-1">
              <li>✓ LinkedIn Profiles</li>
              <li>✓ Facebook Groups</li>
              <li>✓ Job Boards</li>
              <li>✓ Google Maps</li>
              <li>✓ Web Scraping</li>
            </ul>
          </Card>

          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">📊 Lead Scoring</h3>
            <ul className="text-slate-400 text-sm space-y-1">
              <li>✓ Pain Point Analysis</li>
              <li>✓ Buying Signal Detection</li>
              <li>✓ Lead Volume Estimation</li>
              <li>✓ Automation Use Case</li>
              <li>✓ Personalized Outreach</li>
            </ul>
          </Card>

          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">📧 Outreach Channels</h3>
            <ul className="text-slate-400 text-sm space-y-1">
              <li>✓ Email (Primary)</li>
              <li>✓ LinkedIn DM</li>
              <li>✓ WhatsApp</li>
              <li>✓ Google Sheets Sync</li>
              <li>✓ Status Tracking</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
