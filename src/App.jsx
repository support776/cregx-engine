import React, { useState } from 'react';
import { TrendingUp, AlertCircle, Zap, Clock, DollarSign, Target, Save, Share2, Factory, Building2, BookOpen } from 'lucide-react';

export default function CREGXEngine() {
  const [selectedSector, setSelectedSector] = useState('manufacturing');
  const [inputs, setInputs] = useState({
    companyName: 'Acme Corporation',
    pocName: 'John Smith',
    pocContact: '+91-9876543210',
    monthlyLeads: 50,
    avgResponseTime: 4,
    followUpType: 'CRM',
    daysToClose: 14,
    ticketSize: 50000,
    avgFollowUpsPerLead: 3,
  });

  const [saveStatus, setSaveStatus] = useState('');
  const [loading, setLoading] = useState(false);

  // Industry-specific conversion rates and defaults
  const sectorData = {
    manufacturing: {
      name: 'Manufacturing',
      icon: Factory,
      conversionRate: 0.08, // 8%
      description: 'B2B manufacturing, industrial products',
      defaultLeads: 60,
      defaultTicketSize: 500000,
      defaultDaysToClose: 30,
      conversionRange: '5-12%',
      avgCycle: '30-60 days',
      notes: 'Higher conversion due to B2B decision-making'
    },
    realEstate: {
      name: 'Real Estate',
      icon: Building2,
      conversionRate: 0.015, // 1.5%
      description: 'Residential & commercial properties',
      defaultLeads: 40,
      defaultTicketSize: 20000000,
      defaultDaysToClose: 90,
      conversionRange: '0.5-3%',
      avgCycle: '90-180 days',
      notes: 'Lower conversion due to high price point & long cycle'
    },
    education: {
      name: 'Education',
      icon: BookOpen,
      conversionRate: 0.25, // 25%
      description: 'Educational institutions & courses',
      defaultLeads: 100,
      defaultTicketSize: 200000,
      defaultDaysToClose: 7,
      conversionRange: '20-35%',
      avgCycle: '7-14 days',
      notes: 'Highest conversion due to quick decisions & affordability'
    }
  };

  const currentSector = sectorData[selectedSector];
  const SectorIcon = currentSector.icon;

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: isNaN(value) ? value : parseFloat(value) || 0,
    }));
  };

  const handleSectorChange = (sector) => {
    setSelectedSector(sector);
    // Update defaults based on sector
    const defaults = sectorData[sector];
    setInputs(prev => ({
      ...prev,
      monthlyLeads: defaults.defaultLeads,
      ticketSize: defaults.defaultTicketSize,
      daysToClose: defaults.defaultDaysToClose,
    }));
  };

  const calculateMomentumScore = () => {
    const { avgResponseTime, daysToClose, followUpType, avgFollowUpsPerLead } = inputs;
    const followupPenalties = { 'Manual': 15, 'CRM': 8, 'Automated': 3 };
    const penalty = followupPenalties[followUpType] || 8;
    const followUpBonus = Math.min(avgFollowUpsPerLead * 2, 10);
    const score = Math.max(0, 100 - (avgResponseTime * 2) - (daysToClose * 1.5) - penalty + followUpBonus);
    return Math.round(score);
  };

  const calculateIntentDecay = () => {
    const { avgResponseTime } = inputs;
    if (avgResponseTime <= 1) return 72;
    if (avgResponseTime <= 6) return 48;
    if (avgResponseTime <= 24) return 24;
    return 12;
  };

  const calculateRevenueDelay = () => {
    const { monthlyLeads, ticketSize } = inputs;
    // Use industry-specific conversion rate
    return monthlyLeads * currentSector.conversionRate * ticketSize;
  };

  const calculateDormancyRisk = () => {
    const { avgFollowUpsPerLead, daysToClose } = inputs;
    const daysBetweenFollowUps = daysToClose / avgFollowUpsPerLead;
    const dormancyThreshold = 5;
    const riskLevel = daysBetweenFollowUps / dormancyThreshold;
    
    let risk = 'Low', riskScore = 0;
    if (riskLevel > 1.5) { risk = 'Critical'; riskScore = 90; }
    else if (riskLevel > 1.2) { risk = 'High'; riskScore = 70; }
    else if (riskLevel > 0.8) { risk = 'Moderate'; riskScore = 50; }
    else { risk = 'Low'; riskScore = 20; }
    
    return {
      risk, riskScore,
      daysBetweenFollowUps: daysBetweenFollowUps.toFixed(1),
      maxDaysBetweenFollowUps: dormancyThreshold,
      recommendedFollowUpDays: Math.ceil(dormancyThreshold * 0.8)
    };
  };

  const calculateFollowUpEffectiveness = () => {
    const { avgFollowUpsPerLead, avgResponseTime } = inputs;
    let effectiveness = 50;
    
    if (avgFollowUpsPerLead >= 2 && avgFollowUpsPerLead <= 5) effectiveness += 30;
    else if (avgFollowUpsPerLead > 5) effectiveness += 20;
    else if (avgFollowUpsPerLead < 2) effectiveness += 10;
    
    if (avgResponseTime <= 2) effectiveness += 20;
    else if (avgResponseTime <= 6) effectiveness += 15;
    else if (avgResponseTime <= 24) effectiveness += 5;
    
    return Math.min(effectiveness, 100);
  };

  const momentum = calculateMomentumScore();
  const intentDecay = calculateIntentDecay();
  const revenueDelay = calculateRevenueDelay();
  const dormancyRisk = calculateDormancyRisk();
  const followUpEffectiveness = calculateFollowUpEffectiveness();

  const getMomentumColor = (score) => {
    if (score >= 75) return { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-700' };
    if (score >= 50) return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700' };
    return { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', badge: 'bg-rose-100 text-rose-700' };
  };

  const getDormancyColor = (risk) => {
    if (risk === 'Low') return { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700' };
    if (risk === 'Moderate') return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700' };
    return { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700' };
  };

  const momentumColors = getMomentumColor(momentum);
  const dormancyColors = getDormancyColor(dormancyRisk.risk);

  const generateInsights = () => {
    const insights = [];
    if (momentum < 50) insights.push("⚠️ Leads are stalling - decision momentum critically low");
    else if (momentum < 75) insights.push("📊 Leads show moderate progress but face conversion friction");
    else insights.push("✨ Pipeline is healthy with strong decision momentum");
    
    insights.push(`⏰ Leads lose interest within ${intentDecay} hours`);
    if (revenueDelay / 1000000 > 0.1) {
      const displayValue = revenueDelay >= 10000000 ? 
        `₹${(revenueDelay / 10000000).toFixed(1)}Cr` : 
        `₹${(revenueDelay / 100000).toFixed(1)}L`;
      insights.push(`💰 ${displayValue} revenue delayed per month`);
    }
    if (inputs.followUpType === 'Manual') insights.push("🤖 Automate follow-ups for +25-40% improvement");
    if (dormancyRisk.risk === 'Critical') insights.push(`🚨 CRITICAL: Contact every ${dormancyRisk.recommendedFollowUpDays} days max`);
    
    return insights;
  };

  const insights = generateInsights();

  const saveToGoogleSheets = async () => {
    setLoading(true);
    setSaveStatus('💾 Saving to Google Sheets...');
    
    try {
      const data = {
        timestamp: new Date().toLocaleString(),
        sector: currentSector.name,
        conversionRate: (currentSector.conversionRate * 100).toFixed(2) + '%',
        companyName: inputs.companyName,
        pocName: inputs.pocName,
        pocContact: inputs.pocContact,
        monthlyLeads: inputs.monthlyLeads,
        avgResponseTime: inputs.avgResponseTime,
        followUpType: inputs.followUpType,
        daysToClose: inputs.daysToClose,
        ticketSize: inputs.ticketSize,
        avgFollowUpsPerLead: inputs.avgFollowUpsPerLead,
        momentumScore: momentum,
        intentDecayHours: intentDecay,
        revenueDelayRupees: revenueDelay.toFixed(2),
        dormancyRisk: dormancyRisk.risk,
        daysBetweenFollowUps: dormancyRisk.daysBetweenFollowUps,
        followUpEffectiveness: followUpEffectiveness.toFixed(0),
      };

      const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyx6pP2OVIRWbmxhlOOSxW4xG0jN8UYoe2gdzRjyanW5GpNI82WMJLKlrUdk51T7Gno/exec';

      if (SCRIPT_URL.includes('YOUR_SCRIPT_ID')) {
        setSaveStatus('⚠️ Setup required: Add your Google Apps Script URL first');
        setLoading(false);
        return;
      }

      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(data),
        mode: 'no-cors',
      });

      setSaveStatus('✅ Analysis saved to Google Sheets!');
      setTimeout(() => setSaveStatus(''), 4000);
    } catch (error) {
      console.error('Error saving to Google Sheets:', error);
      setSaveStatus('⚠️ Error saving. Check console (F12) for details.');
    }
    
    setLoading(false);
  };

  const exportAsCSV = () => {
    const timestamp = new Date().toLocaleString();
    const csvData = `CREGX Engine v4.0 - Industry-Specific Analysis
Generated: ${timestamp}

SECTOR: ${currentSector.name}
Conversion Rate: ${(currentSector.conversionRate * 100).toFixed(2)}% (Industry-Specific)

COMPANY INFORMATION
Company Name,${inputs.companyName}
POC Name,${inputs.pocName}
POC Contact,${inputs.pocContact}

INPUT METRICS
Monthly Leads,${inputs.monthlyLeads}
Avg Response Time (hrs),${inputs.avgResponseTime}
Follow-up Type,${inputs.followUpType}
Days to Close,${inputs.daysToClose}
Avg Ticket Size (₹),${inputs.ticketSize}
Avg Follow-ups Per Lead,${inputs.avgFollowUpsPerLead}

ANALYSIS RESULTS
Lead Momentum Score,${momentum}
Intent Decay (hours),${intentDecay}
Revenue Delay (₹),${revenueDelay.toFixed(2)}
Dormancy Risk,${dormancyRisk.risk}
Days Between Follow-ups,${dormancyRisk.daysBetweenFollowUps}
Follow-up Effectiveness (%),${followUpEffectiveness.toFixed(0)}

INSIGHTS
${insights.map((insight, idx) => `"${idx + 1}. ${insight}"`).join('\n')}`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvData));
    element.setAttribute('download', `CREGX_${currentSector.name}_${inputs.companyName.replace(/\s+/g, '_')}_${new Date().getTime()}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto mb-8 md:mb-12">
        <div className="flex items-center gap-3 md:gap-4 mb-4">
          <div className="w-10 h-10 bg-cyan-400 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
            <Zap className="w-6 h-6 text-slate-900" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <h1 className="text-3xl md:text-4xl font-bold text-white">CREGX Engine v4.0</h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1">
              {inputs.companyName} • {currentSector.name} Sector • {(currentSector.conversionRate * 100).toFixed(1)}% Conversion
            </p>
          </div>
        </div>
        <p className="text-slate-400 text-base md:text-lg">Industry-Specific Sales Pipeline Intelligence</p>
      </div>

      {/* Sector Selection */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 md:p-6 backdrop-blur-sm">
          <h2 className="text-lg md:text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-cyan-400" />
            Select Your Industry
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(sectorData).map(([key, sector]) => {
              const Icon = sector.icon;
              const isSelected = selectedSector === key;
              return (
                <button
                  key={key}
                  onClick={() => handleSectorChange(key)}
                  className={`p-4 rounded-lg border-2 transition text-left ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-400/10'
                      : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span className="font-semibold text-white">{sector.name}</span>
                  </div>
                  <p className="text-xs text-slate-300 mb-2">{sector.description}</p>
                  <div className="text-xs font-bold text-cyan-400">
                    {(sector.conversionRate * 100).toFixed(1)}% Conversion Rate
                  </div>
                  <div className="text-xs text-slate-400 mt-1">Avg cycle: {sector.avgCycle}</div>
                </button>
              );
            })}
          </div>
          <div className="mt-4 p-3 bg-blue-900/30 border border-blue-500/30 rounded-lg">
            <p className="text-xs text-blue-300">
              <strong>ℹ️ {currentSector.name} Note:</strong> {currentSector.notes}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 md:p-6 backdrop-blur-sm space-y-4 sticky top-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg md:text-xl font-semibold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              Pipeline Inputs
            </h2>

            <div className="bg-slate-700/30 rounded-lg p-3 md:p-4 border border-slate-600/50 space-y-3">
              <h3 className="text-xs font-semibold text-cyan-400 uppercase">Company Info</h3>
              
              <div className="space-y-2">
                <label className="block text-xs md:text-sm font-medium text-slate-300">Company Name</label>
                <input type="text" value={inputs.companyName} onChange={(e) => handleInputChange('companyName', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" placeholder="e.g., Acme Corp" />
              </div>

              <div className="space-y-2">
                <label className="block text-xs md:text-sm font-medium text-slate-300">POC Name</label>
                <input type="text" value={inputs.pocName} onChange={(e) => handleInputChange('pocName', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" placeholder="e.g., John Smith" />
              </div>

              <div className="space-y-2">
                <label className="block text-xs md:text-sm font-medium text-slate-300">POC Contact</label>
                <input type="text" value={inputs.pocContact} onChange={(e) => handleInputChange('pocContact', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" placeholder="+91-9876543210" />
              </div>
            </div>

            <div className="border-t border-slate-600/50 pt-4">
              <h3 className="text-xs font-semibold text-cyan-400 uppercase mb-3">Sales Metrics</h3>
              <div className="space-y-3">
                <div className="space-y-2">
                  <label className="block text-xs md:text-sm font-medium text-slate-300">Monthly Leads</label>
                  <input type="number" value={inputs.monthlyLeads} onChange={(e) => handleInputChange('monthlyLeads', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs md:text-sm font-medium text-slate-300">Response Time (hrs)</label>
                  <input type="number" value={inputs.avgResponseTime} onChange={(e) => handleInputChange('avgResponseTime', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs md:text-sm font-medium text-slate-300">Follow-up Type</label>
                  <select value={inputs.followUpType} onChange={(e) => handleInputChange('followUpType', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400">
                    <option>Manual</option>
                    <option>CRM</option>
                    <option>Automated</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs md:text-sm font-medium text-slate-300">Days to Close</label>
                  <input type="number" value={inputs.daysToClose} onChange={(e) => handleInputChange('daysToClose', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs md:text-sm font-medium text-slate-300">Avg Deal Size (₹)</label>
                  <input type="number" value={inputs.ticketSize} onChange={(e) => handleInputChange('ticketSize', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" />
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-600/50">
                  <label className="block text-xs md:text-sm font-medium text-slate-300">⭐ Follow-ups Per Lead</label>
                  <input type="number" value={inputs.avgFollowUpsPerLead} onChange={(e) => handleInputChange('avgFollowUpsPerLead', e.target.value)} className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400" />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-600/50 pt-4 space-y-2">
              <div className="bg-emerald-900/30 border border-emerald-500/30 rounded-lg p-3 text-xs">
                <p className="text-emerald-300"><strong>Conversion Rate:</strong> {(currentSector.conversionRate * 100).toFixed(2)}% ({currentSector.conversionRange})</p>
                <p className="text-emerald-300 mt-1 text-xs">Industry-specific for accurate revenue delay calculation</p>
              </div>
              <button onClick={saveToGoogleSheets} disabled={loading} className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition text-sm">
                <Save className="w-4 h-4" />
                {loading ? 'Saving...' : '💾 Save to Google Sheets'}
              </button>
              <button onClick={exportAsCSV} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition text-sm">
                <Share2 className="w-4 h-4" />
                📥 Export as CSV
              </button>
              {saveStatus && (
                <div className={`text-xs p-2 rounded text-center ${saveStatus.includes('✅') ? 'bg-emerald-900 text-emerald-200' : 'bg-amber-900 text-amber-200'}`}>
                  {saveStatus}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          <div className={`${momentumColors.bg} border ${momentumColors.border} rounded-xl p-6 md:p-8`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xs md:text-sm font-semibold text-slate-600 mb-2">LEAD MOMENTUM</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-bold text-slate-900">{momentum}</span>
                  <span className="text-lg text-slate-600">/100</span>
                </div>
              </div>
              <div className={`${momentumColors.badge} rounded-full p-3`}>
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-white/30 rounded-full h-3"><div className={`h-full ${momentum >= 75 ? 'bg-emerald-500' : momentum >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${momentum}%` }} /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-slate-300">INTENT DECAY</h3>
                <Clock className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="text-3xl font-bold text-white">{intentDecay}<span className="text-sm text-slate-400"> hrs</span></div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-slate-300">REVENUE DELAY</h3>
                <DollarSign className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-3xl font-bold text-white">
                {revenueDelay >= 10000000 ? `₹${(revenueDelay / 10000000).toFixed(1)}Cr` : `₹${(revenueDelay / 100000).toFixed(1)}L`}
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-slate-300">EFFECTIVENESS</h3>
                <Zap className="w-5 h-5 text-violet-400" />
              </div>
              <div className="text-3xl font-bold text-white">{followUpEffectiveness.toFixed(0)}<span className="text-sm text-slate-400">%</span></div>
            </div>
          </div>

          <div className={`${dormancyColors.bg} border ${dormancyColors.border} rounded-xl p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs md:text-sm font-semibold text-slate-600">🚨 DORMANCY RISK</h3>
              <span className="text-4xl">⏱️</span>
            </div>
            <div className="text-4xl font-bold text-slate-900 mb-4">{dormancyRisk.risk}</div>
            <div className="bg-white/20 rounded-lg p-3 space-y-2 text-sm">
              <div className="flex justify-between"><span>Days Between:</span><span className="font-bold">{dormancyRisk.daysBetweenFollowUps}d</span></div>
              <div className="flex justify-between"><span>Max Recommended:</span><span className="font-bold">5d</span></div>
              <div className="flex justify-between"><span>Optimal:</span><span className="font-bold">Every {dormancyRisk.recommendedFollowUpDays}d</span></div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-cyan-400" />
              Insights
            </h3>
            <div className="space-y-2">
              {insights.map((insight, idx) => (
                <div key={idx} className="flex gap-2 p-2 bg-slate-700/30 rounded">
                  <span className="text-lg flex-shrink-0">{insight.charAt(0)}</span>
                  <p className="text-slate-300 text-xs">{insight.substring(1)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-700/50 text-slate-500 text-xs">
        CREGX Engine v4.0 • Industry-Specific Conversion Rates • Manufacturing (8%) | Real Estate (1.5%) | Education (25%) • Production Ready
      </div>
    </div>
  );
}
