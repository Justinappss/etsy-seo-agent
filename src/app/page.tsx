"use client";

import { useState, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { EtsyListing, SEOScore, ProductType } from "@/types";
import { CATEGORIES, PRODUCT_TEMPLATES } from "@/constants/templates";
import { analyzeListing, generateTags, generateTitle } from "@/lib/seo";
import { 
  BarChart3, 
  Search, 
  Plus, 
  Save, 
  Copy, 
  RefreshCcw, 
  Info, 
  CheckCircle2, 
  AlertTriangle,
  Layout,
  Tag,
  AlignLeft,
  ChevronRight,
  TrendingUp,
  Store
} from "lucide-react";

export default function Home() {
  const [listings, setListings] = useLocalStorage<EtsyListing[]>("etsy-listings", []);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'optimize'>('details');

  const activeListing = useMemo(() => {
    return listings.find(l => l.id === activeId) || {
      id: "",
      title: "",
      tags: [],
      description: "",
      category: "Spreadsheet Template",
      targetAudience: "",
      price: 0,
      lastUpdated: new Date().toISOString()
    } as EtsyListing;
  }, [listings, activeId]);

  const score = useMemo(() => {
    if (!activeId) return null;
    return analyzeListing(activeListing);
  }, [activeListing, activeId]);

  const updateListing = (updates: Partial<EtsyListing>) => {
    if (!activeId) return;
    setListings(prev => prev.map(l => l.id === activeId ? { ...l, ...updates, lastUpdated: new Date().toISOString() } : l));
  };

  const createListing = () => {
    const id = Math.random().toString(36).substr(2, 9);
    const newList: EtsyListing = {
      id,
      title: "",
      tags: [],
      description: "",
      category: "Spreadsheet Template",
      targetAudience: "",
      price: 0,
      lastUpdated: new Date().toISOString()
    };
    setListings(prev => [...prev, newList]);
    setActiveId(id);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Simple notification would be nice, but keeping it concise
  };

  const handleOptimize = () => {
    if (!activeId) return;
    const newTags = generateTags(activeListing.category, activeListing.targetAudience);
    const newTitles = generateTitle(activeListing.category, "Digital Spreadsheet", activeListing.targetAudience);
    
    // For now just update with the first generated
    updateListing({
      tags: newTags,
      title: newTitles[0]
    });
    setActiveTab('optimize');
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-72 border-r border-white/10 flex flex-col bg-black/40">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 etsy-bg rounded-lg flex items-center justify-center">
              <Store className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg">Etsy SEO Agent</h1>
          </div>
          <button 
            onClick={createListing}
            className="w-full btn-secondary flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Listing
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {listings.map(l => (
            <button
              key={l.id}
              onClick={() => setActiveId(l.id)}
              className={`w-full text-left p-3 rounded-lg text-sm transition-all ${
                activeId === l.id ? 'bg-white/10 border border-white/10' : 'text-gray-500 hover:bg-white/5'
              }`}
            >
              <div className="font-medium truncate">{l.title || "Untitled Listing"}</div>
              <div className="text-[10px] uppercase mt-1 opacity-50">{l.category}</div>
            </button>
          ))}
          {listings.length === 0 && (
            <div className="text-center py-12 text-gray-600 text-xs italic">
              No listings saved yet.
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-black/20">
        {!activeId ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <TrendingUp className="w-16 h-16 mb-4 opacity-10" />
            <p>Select or create a listing to start optimizing.</p>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto p-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Editor Tabs */}
              <div className="flex gap-8 border-b border-white/10">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`pb-4 text-sm font-bold relative ${activeTab === 'details' ? 'etsy-orange' : 'text-gray-500'}`}
                >
                  Listing Details
                  {activeTab === 'details' && <div className="absolute bottom-0 left-0 right-0 h-0.5 etsy-bg rounded-full" />}
                </button>
                <button 
                  onClick={() => setActiveTab('optimize')}
                  className={`pb-4 text-sm font-bold relative ${activeTab === 'optimize' ? 'etsy-orange' : 'text-gray-500'}`}
                >
                  SEO Optimization
                  {activeTab === 'optimize' && <div className="absolute bottom-0 left-0 right-0 h-0.5 etsy-bg rounded-full" />}
                </button>
              </div>

              {activeTab === 'details' ? (
                <div className="space-y-6 animate-in fade-in">
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-widest flex items-center gap-2">
                      <Layout className="w-4 h-4 text-info" />
                      Listing Title (Max 140 chars)
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={activeListing.title}
                        onChange={(e) => updateListing({ title: e.target.value })}
                        placeholder="e.g. Sports Card Tracker Spreadsheet, Card Flip Profit Calculator..."
                      />
                      <span className={`absolute right-3 bottom-3 text-[10px] ${activeListing.title.length > 140 ? 'text-red-500' : 'text-gray-500'}`}>
                        {activeListing.title.length}/140
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-500 tracking-widest">Category</label>
                      <select 
                        value={activeListing.category}
                        onChange={(e) => updateListing({ category: e.target.value as ProductType })}
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-500 tracking-widest">Target Audience</label>
                      <input 
                        type="text" 
                        value={activeListing.targetAudience}
                        onChange={(e) => updateListing({ targetAudience: e.target.value })}
                        placeholder="e.g. Card Collectors"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-widest flex items-center gap-2">
                      <Tag className="w-4 h-4 text-info" />
                      Tags (13 Max)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {Array.from({ length: 13 }).map((_, i) => (
                        <div key={i} className="relative">
                          <input 
                            type="text" 
                            className="text-xs py-2"
                            value={activeListing.tags[i] || ""}
                            onChange={(e) => {
                              const newTags = [...activeListing.tags];
                              newTags[i] = e.target.value;
                              updateListing({ tags: newTags.filter(Boolean) });
                            }}
                            placeholder={`Tag ${i + 1}`}
                          />
                          <span className={`absolute right-2 top-2 text-[8px] ${activeListing.tags[i]?.length > 20 ? 'text-red-500' : 'text-gray-600'}`}>
                            {activeListing.tags[i]?.length || 0}/20
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-widest flex items-center gap-2">
                      <AlignLeft className="w-4 h-4 text-info" />
                      Description
                    </label>
                    <textarea 
                      className="min-h-[200px] text-sm leading-relaxed"
                      value={activeListing.description}
                      onChange={(e) => updateListing({ description: e.target.value })}
                      placeholder="Hook → What You Get → How It Works..."
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in">
                  <div className="glass-card p-6 border-info/20">
                    <h3 className="text-info font-bold flex items-center gap-2 mb-4">
                      <RefreshCcw className="w-4 h-4" />
                      Smart Suggestions
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-bold uppercase text-gray-500 mb-2 block">Optimized Titles</label>
                        <div className="space-y-2">
                          {generateTitle(activeListing.category, "Template", activeListing.targetAudience).map((t, i) => (
                            <div key={i} className="flex gap-2">
                              <div className="flex-1 text-xs bg-white/5 p-3 rounded-lg border border-white/5 italic">"{t}"</div>
                              <button onClick={() => copyToClipboard(t)} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg"><Copy className="w-4 h-4" /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-gray-500 mb-2 block">Top Performance Tags</label>
                        <div className="flex flex-wrap gap-2">
                          {generateTags(activeListing.category, activeListing.targetAudience).map((t, i) => (
                            <span key={i} className="px-2 py-1 bg-info/10 text-info text-[10px] rounded border border-info/20">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-6">
                    <h3 className="font-bold flex items-center gap-2 mb-6">
                      <Info className="w-4 h-4 text-gray-400" />
                      Etsy Algorithm Best Practices
                    </h3>
                    <ul className="space-y-3 text-xs text-gray-400">
                      <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> First 140 chars of title are the most critical for search.</li>
                      <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Use all 13 tags. Etsy considers missing tags a lost opportunity.</li>
                      <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Don't repeat words. Title + Tags = combined search power.</li>
                      <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Front-load your main keyword. "Sports Card Tracker" > "Tracker for Cards".</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Scorecard Sidebar */}
            <div className="space-y-6">
              <div className="glass-card p-8 text-center sticky top-10">
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-2">SEO Score</div>
                <div className={`text-6xl font-bold mb-4 ${
                  score!.total > 80 ? 'text-green-500' : score!.total > 50 ? 'etsy-orange' : 'text-red-500'
                }`}>
                  {score?.total}
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-8">
                  <div 
                    className="h-full etsy-bg transition-all duration-500" 
                    style={{ width: `${score?.total}%` }}
                  />
                </div>

                <div className="space-y-6 text-left">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-gray-500 mb-4 tracking-widest">Feedback</h4>
                    <div className="space-y-3">
                      {score?.feedback.title.concat(score.feedback.tags).map((f, i) => (
                        <div key={i} className="flex gap-2 text-[11px] text-gray-300 leading-relaxed">
                          <AlertTriangle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                          {f}
                        </div>
                      ))}
                      {score?.total === 100 && (
                        <div className="flex gap-2 text-[11px] text-green-400">
                          <CheckCircle2 className="w-3 h-3 shrink-0" />
                          Listing is perfectly optimized for Etsy!
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleOptimize}
                  className="w-full btn-primary mt-10 flex items-center justify-center gap-2"
                >
                  <BarChart3 className="w-4 h-4" />
                  Auto-Optimize
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
