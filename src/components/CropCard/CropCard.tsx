import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CropRecommendation } from '../../types';
import { Button } from '../Button/Button';
import { Modal } from '../Modal/Modal';
import { 
  CheckCircle2, 
  TrendingUp, 
  Wallet, 
  Award, 
  ChevronRight, 
  Info, 
  Percent, 
  Coins, 
  ReceiptText,
  BookOpen,
  Bot
} from 'lucide-react';

interface CropCardProps {
  crop: CropRecommendation;
}

export const CropCard: React.FC<CropCardProps> = ({ crop }) => {
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleGetDetails = () => {
    const cropName = crop.crop.toLowerCase();
    if (cropName.includes('rice') || cropName.includes('paddy') || cropName.includes('धान')) {
      navigate('/crop-details/rice');
    } else if (cropName.includes('wheat') || cropName.includes('गेहूँ')) {
      navigate('/crop-details/wheat');
    } else {
      const slug = encodeURIComponent(crop.crop.toLowerCase().replace(/\s+/g, '-'));
      navigate(`/crop-details/${slug}`, { state: { cropName: crop.crop } });
    }
  };

  const handleAskAssistant = () => {
    navigate('/assistant', {
      state: {
        selectedCrop: crop.crop,
        cropData: crop
      }
    });
  };

  const formatRupee = (amount: number | undefined) => {
    if (amount === undefined || isNaN(amount)) return '₹0';
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return { label: '#1 Top Recommendation', emoji: '🥇', bg: 'bg-amber-500/20 text-amber-300 border-amber-400/30' };
      case 2:
        return { label: '#2 High Potential', emoji: '🥈', bg: 'bg-white/10 text-white/90 border-white/20' };
      case 3:
        return { label: '#3 Recommended', emoji: '🥉', bg: 'bg-amber-500/15 text-amber-200 border-amber-300/20' };
      default:
        return { label: `#${rank} Recommendation`, emoji: '🌾', bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' };
    }
  };

  const rankInfo = getRankBadge(crop.rank);

  return (
    <>
      <div 
        id={`crop-card-${crop.rank}`}
        className="bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 shadow-xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-all duration-250 ease-out p-6 flex flex-col justify-between group hover:border-emerald-400/50 relative overflow-hidden text-white"
      >
        {/* Top Accent Bar */}
        <div className={`absolute top-0 left-0 right-0 h-1.5 ${
          crop.rank === 1 
            ? 'bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-400' 
            : 'bg-gradient-to-r from-emerald-500 to-teal-500'
        }`} />

        <div className="space-y-5">
          {/* Header Row: Rank Badge & Status */}
          <div className="flex items-center justify-between gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-xs ${rankInfo.bg}`}>
              <span>{rankInfo.emoji}</span>
              <span>{rankInfo.label}</span>
            </span>

            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-xs ${
              crop.affordable || crop.status?.toLowerCase().includes('within')
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                : 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
            }`}>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{crop.status || (crop.affordable ? 'Within Budget' : 'Over Budget')}</span>
            </span>
          </div>

          {/* Crop Title */}
          <div>
            <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>{crop.crop}</span>
            </h3>
          </div>

          {/* Key Score Metrics Grid */}
          <div className="grid grid-cols-3 gap-2.5 p-3 bg-white/5 backdrop-blur-xs rounded-xl border border-white/10 text-center">
            {/* Final Score */}
            <div className="p-2 bg-white/5 rounded-lg border border-white/10 shadow-2xs">
              <span className="text-[11px] font-medium text-white/60 block">Final Score</span>
              <span className="text-lg font-black text-emerald-400">
                {crop.finalScore.toFixed(2)}
              </span>
            </div>

            {/* Market Score */}
            <div className="p-2 bg-white/5 rounded-lg border border-white/10 shadow-2xs">
              <span className="text-[11px] font-medium text-white/60 block">Market Score</span>
              <span className="text-base font-bold text-white">
                {crop.marketScore.toFixed(2)}
              </span>
            </div>

            {/* Budget Score */}
            <div className="p-2 bg-white/5 rounded-lg border border-white/10 shadow-2xs">
              <span className="text-[11px] font-medium text-white/60 block">Budget Score</span>
              <span className="text-base font-bold text-teal-300">
                {crop.budgetScore.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Budget & Cost Details */}
          <div className="p-4 bg-[#1EA064]/12 backdrop-blur-xs rounded-xl border border-[#50DC96]/20 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-white/80 flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-emerald-400" />
                <span className="font-medium">Cultivation Cost:</span>
              </span>
              <strong className="text-white font-bold text-sm">
                {formatRupee(crop.cultivationCost?.total)}
              </strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/80 flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-teal-300" />
                <span className="font-medium">Remaining Budget:</span>
              </span>
              <strong className="text-emerald-300 font-bold">
                {formatRupee(crop.budgetDetails?.remaining)}
              </strong>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/15">
              <span className="text-white/80 flex items-center gap-1.5">
                <Percent className="w-4 h-4 text-amber-300" />
                <span className="font-medium">Budget Utilization:</span>
              </span>
              <span className="font-bold text-emerald-300 px-2 py-0.5 bg-white/10 backdrop-blur-xs rounded-md border border-white/20 text-[11px]">
                {crop.budgetDetails?.utilizationPercentage}%
              </span>
            </div>
          </div>

          {/* Why this crop? */}
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-white/50">
              Why this crop?
            </span>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
              {crop.reason}
            </p>
          </div>
        </div>

        {/* Action Buttons: View Cost Breakdown, Get Details & Ask Assistant */}
        <div className="pt-4 mt-2 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              id={`btn-cost-breakdown-${crop.rank}`}
              className="w-full justify-center !text-xs"
              onClick={() => setIsBreakdownOpen(true)}
              leftIcon={<ReceiptText className="w-3.5 h-3.5 text-emerald-400" />}
            >
              Cost Breakdown
            </Button>

            <Button
              variant="primary"
              size="sm"
              id={`btn-get-details-${crop.rank}`}
              className="w-full justify-center !text-xs font-bold"
              onClick={handleGetDetails}
              leftIcon={<BookOpen className="w-3.5 h-3.5" />}
              rightIcon={<ChevronRight className="w-3.5 h-3.5 opacity-70" />}
            >
              Get Details
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            id={`btn-ask-assistant-${crop.rank}`}
            className="w-full justify-center !text-xs font-bold border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20"
            onClick={handleAskAssistant}
            leftIcon={<Bot className="w-3.5 h-3.5 text-emerald-400" />}
          >
            Ask Assistant About {crop.crop}
          </Button>
        </div>
      </div>

      {/* Cost Breakdown Modal */}
      <Modal
        isOpen={isBreakdownOpen}
        onClose={() => setIsBreakdownOpen(false)}
        title={`${crop.crop} — Cultivation Cost Breakdown`}
        subtitle={`Detailed cost items for cultivating ${crop.crop}`}
        maxWidth="md"
      >
        <div className="space-y-6">
          {/* Summary Box */}
          <div className="p-4 bg-emerald-500/15 backdrop-blur-md rounded-2xl border border-emerald-400/30 flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300 font-medium">Estimated Total Cost</p>
              <h4 className="text-2xl font-black text-white mt-0.5">
                {formatRupee(crop.cultivationCost?.total)}
              </h4>
            </div>
            <div className="text-right">
              <span className="text-xs px-3 py-1 rounded-full font-bold bg-white/10 text-emerald-300 border border-white/20 shadow-xs">
                Rank #{crop.rank}
              </span>
            </div>
          </div>

          {/* Cost Items Table / List */}
          <div className="space-y-2 text-sm">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
              Expense Itemization
            </h5>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/12 space-y-2.5">
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">🌱 Seed</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.seed)}</span>
              </div>
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">🧪 Fertilizer</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.fertilizer)}</span>
              </div>
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">🛡️ Crop Protection</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.cropProtection)}</span>
              </div>
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">💧 Irrigation</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.irrigation)}</span>
              </div>
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">🧑‍🌾 Labour</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.labour)}</span>
              </div>
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">🚜 Machinery</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.machinery)}</span>
              </div>
              <div className="flex justify-between items-center py-1 text-white/80">
                <span className="font-medium">📦 Miscellaneous</span>
                <span className="font-bold text-white">{formatRupee(crop.cultivationCost?.miscellaneous)}</span>
              </div>

              <div className="pt-3 border-t border-white/20 flex justify-between items-center font-black text-base text-white">
                <span>Total Cultivation Cost</span>
                <span className="text-emerald-400">{formatRupee(crop.cultivationCost?.total)}</span>
              </div>
            </div>
          </div>

          {/* Budget Feasibility Stats */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="text-white/60 font-medium block">Available Budget</span>
              <span className="text-sm font-bold text-white mt-0.5">
                {formatRupee(crop.budgetDetails?.available)}
              </span>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="text-white/60 font-medium block">Remaining After Cultivation</span>
              <span className="text-sm font-bold text-emerald-400 mt-0.5">
                {formatRupee(crop.budgetDetails?.remaining)}
              </span>
            </div>
          </div>

          {/* Close button */}
          <div className="pt-2 border-t border-white/12 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setIsBreakdownOpen(false)}>
              Close Breakdown
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

