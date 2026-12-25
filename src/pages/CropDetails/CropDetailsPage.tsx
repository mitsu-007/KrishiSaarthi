import React from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Sprout, AlertCircle, Sparkles, BookOpen, Bot } from 'lucide-react';
import { RiceDetails } from './RiceDetails';
import { WheatDetails } from './WheatDetails';
import { Button } from '../../components/Button/Button';

export const CropDetailsPage: React.FC = () => {
  const { cropId } = useParams<{ cropId: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const passedCropName = (location.state as { cropName?: string })?.cropName;
  const rawId = (cropId || '').toLowerCase().trim();

  const isRice = rawId === 'rice' || rawId.includes('rice') || rawId.includes('paddy') || rawId.includes('धान');
  const isWheat = rawId === 'wheat' || rawId.includes('wheat') || rawId.includes('गेहूँ');

  const displayCropName = passedCropName || (
    isRice ? 'Rice / Paddy (धान)' :
    isWheat ? 'Wheat (गेहूँ)' :
    rawId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  );

  return (
    <div className="min-h-screen bg-[#071510] text-white pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation / Header Bar */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button
            onClick={() => navigate(-1)}
            id="btn-back-recommendation"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/assistant', { state: { selectedCrop: displayCropName } })}
              id="btn-ask-assistant-crop-details"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600/80 hover:bg-emerald-500 border border-emerald-400/30 text-white text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shadow-xs"
            >
              <Bot className="w-4 h-4 text-emerald-300" />
              <span>Ask Assistant About {displayCropName}</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-400/20 backdrop-blur-xs">
              <Sprout className="w-3.5 h-3.5 text-emerald-400" />
              <span>Crop Hub</span>
            </div>
          </div>
        </div>

        {/* Render Crop Content based on cropId */}
        {isRice ? (
          <RiceDetails />
        ) : isWheat ? (
          <WheatDetails />
        ) : (
          /* Unsupported Crop Message Card */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-8 sm:p-14 border border-white/15 shadow-2xl text-center space-y-6 relative overflow-hidden text-white my-8"
          >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-amber-500/20 border border-amber-400/30 text-amber-300 flex items-center justify-center mx-auto shadow-xl backdrop-blur-md">
              <AlertCircle className="w-10 h-10" />
            </div>

            <div className="space-y-3 max-w-lg mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Crop Learning Registry</span>
              </span>

              <h1 className="text-2xl sm:text-3xl font-black text-white">
                {displayCropName}
              </h1>

              {/* Exact Mandated Message */}
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/15 my-4">
                <p className="text-lg sm:text-xl font-bold text-emerald-300">
                  Data not available for this crop yet.
                </p>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">
                Detailed agronomic learning guides and verified cultivation practices are currently published for <strong className="text-white">Rice</strong> and <strong className="text-white">Wheat</strong>. Our agronomy team is compiling verified data for other crops.
              </p>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/recommendation')}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Return to Recommendations
              </Button>

              <div className="flex items-center gap-2">
                <Link to="/crop-details/rice">
                  <Button variant="outline" size="md" leftIcon={<BookOpen className="w-4 h-4 text-emerald-400" />}>
                    View Rice Guide
                  </Button>
                </Link>

                <Link to="/crop-details/wheat">
                  <Button variant="outline" size="md" leftIcon={<BookOpen className="w-4 h-4 text-amber-400" />}>
                    View Wheat Guide
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
