import React from 'react';
import { motion } from 'motion/react';
import { Sprout, Target, Compass, HeartHandshake, ShieldCheck, CheckCircle2, Users, Lightbulb } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { useNavigate } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 }
  }
};

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#071510] text-white pt-28 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto space-y-12"
      >
        {/* Header Hero */}
        <motion.div 
          variants={fadeInUp}
          className="bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/15 shadow-2xl text-center space-y-4 text-white"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#0A9F6E] text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-950/40 border border-emerald-400/30 hover:scale-105 transition-transform duration-200">
            <Sprout className="w-8 h-8" />
          </div>

          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-300 bg-white/10 px-3.5 py-1 rounded-full border border-white/15 backdrop-blur-md">
            AI-Powered Agricultural Platform
          </span>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            About KrishiSaarthi Platform
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
            A dedicated agricultural technology platform designed to aid Indian farmers in selecting optimal crops based on land size, geographical location, and seasonal parameters.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div 
          variants={fadeInUp}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          <div className="bg-[#0B2E21]/80 backdrop-blur-md text-white p-8 rounded-3xl border border-emerald-400/30 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 border border-emerald-400/30">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Our Mission</h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Help farmers make more informed crop-selection decisions using accessible technology and agricultural information.
              </p>
            </div>

            <div className="pt-4 border-t border-white/12 text-xs text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Free, accessible, and farmer-friendly digital guidance.</span>
            </div>
          </div>

          <div className="bg-[#0B1F18]/60 backdrop-blur-md p-8 rounded-3xl border border-white/15 shadow-xl space-y-4 text-white">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 border border-emerald-400/30">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">What We Aim to Do</h2>

            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-3 text-sm text-white/80">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Simplify Crop Selection:</strong> Provide easy-to-understand recommendations without complex jargon.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Access Agricultural Info:</strong> Make seasonal crop data readily available to all farmers.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Support Location-Aware Decisions:</strong> Match crops with state, district, and regional soil characteristics.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Digital Farmer Experience:</strong> Deliver an accessible interface designed for mobile and low-bandwidth environments.</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Guiding Principles */}
        <motion.div 
          variants={fadeInUp}
          className="bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl p-8 border border-white/15 shadow-xl space-y-6 text-white"
        >
          <div className="text-center space-y-2">
            <h2 className="text-xl font-bold text-white">Platform Principles</h2>
            <p className="text-xs text-white/60">Built with privacy, trustworthiness, and simplicity at its core.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 text-center hover:bg-white/10 transition-colors duration-200">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto border border-emerald-400/30">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Regional Accuracy</h3>
              <p className="text-xs text-white/70">Tailored data mapping for all 28 Indian states and districts.</p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 text-center hover:bg-white/10 transition-colors duration-200">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto border border-emerald-400/30">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Farmer First</h3>
              <p className="text-xs text-white/70">Zero unnecessary personal data requests or intrusive forms.</p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 text-center hover:bg-white/10 transition-colors duration-200">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto border border-emerald-400/30">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Modern Agriculture</h3>
              <p className="text-xs text-white/70">Engineered with smart technology to digitize and simplify rural farming decisions.</p>
            </div>
          </div>

          <div className="pt-4 text-center">
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate('/recommendation')}
            >
              Try Recommendation Tool Now
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
