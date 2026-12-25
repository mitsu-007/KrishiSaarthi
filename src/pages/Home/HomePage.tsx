import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button/Button';
import { LoginPromptModal } from '../../components/Modal/LoginPromptModal';
import { 
  Sprout, 
  MapPin, 
  Sun, 
  CheckCircle2, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  BarChart3, 
  Layers
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const handleStartRecommendation = () => {
    if (isLoggedIn) {
      navigate('/recommendation');
    } else {
      setShowLoginPrompt(true);
    }
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about-project');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        delay: custom * 0.08,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <div className="flex flex-col min-h-screen text-white bg-[#071510]">
      {/* HERO SECTION WITH SHARP BACKGROUND IMAGE & DARK GLASS OVERLAY */}
      <section 
        className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-white/10 bg-[#071510] bg-cover bg-top bg-no-repeat"
        style={{
          backgroundImage: `url('https://res.cloudinary.com/dkduejkuj/image/upload/v1787171433/ChatGPT_Image_Aug_20_2026_01_59_41_AM_taauyd.png')`,
          backgroundPosition: 'center top'
        }}
      >
        {/* Dark subtle gradient overlay to keep text highly readable without dulling or blurring the landscape */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071510]/80 via-[#071510]/60 to-[#071510] pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-24 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column - Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fadeInUpVariants}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold border border-white/15 shadow-sm"
              >
                <Sprout className="w-4 h-4 text-emerald-400" />
                <span>AI-Powered Agricultural Support Platform</span>
              </motion.div>

              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeInUpVariants}
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight"
              >
                Smart Crop Recommendation for <span className="text-[#0A9F6E]">Better Farming</span>
              </motion.h1>

              <motion.p
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeInUpVariants}
                className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                Make informed crop decisions using your land, location, and growing season.
              </motion.p>

              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={fadeInUpVariants}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"
              >
                <Button
                  variant="primary"
                  size="lg"
                  id="btn-hero-get-recommendation"
                  onClick={handleStartRecommendation}
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                  className="w-full sm:w-auto"
                >
                  Get Recommendation
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  id="btn-hero-learn-more"
                  onClick={scrollToAbout}
                  className="w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </motion.div>

              {/* Quick Trust Badges */}
              <motion.div
                custom={4}
                initial="hidden"
                animate="visible"
                variants={fadeInUpVariants}
                className="pt-6 grid grid-cols-3 gap-4 border-t border-white/15 text-left"
              >
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white">28</p>
                  <p className="text-xs text-white/70 font-semibold">Indian States</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">3</p>
                  <p className="text-xs text-white/70 font-semibold">Crop Seasons</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white">100%</p>
                  <p className="text-xs text-white/70 font-semibold">Free for Farmers</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Premium Dark Transparent Glass Recommendation Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md bg-[#0A1914]/45 backdrop-blur-xl p-6 sm:p-8 rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-white/16 space-y-6 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300">
                <div className="flex items-center justify-between pb-4 border-b border-white/15">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-xs border border-white/15 flex items-center justify-center text-lg shadow-xs">
                      🌾
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Sample Recommendation</h4>
                      <p className="text-xs text-white/70 font-medium">Kharif Season • Delhi</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 bg-emerald-500/20 backdrop-blur-xs text-emerald-300 rounded-full border border-emerald-400/30">
                    95% Match
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/10 text-xs space-y-2">
                    <div className="flex justify-between text-white/70 font-medium">
                      <span>Farm Land Area:</span>
                      <strong className="text-white font-bold">2.5 Acres</strong>
                    </div>
                    <div className="flex justify-between text-white/70 font-medium">
                      <span>State & District:</span>
                      <strong className="text-white font-bold">Delhi, New Delhi</strong>
                    </div>
                    <div className="flex justify-between text-white/70 font-medium">
                      <span>Agricultural Season:</span>
                      <strong className="text-emerald-400 font-bold">Kharif (Monsoon)</strong>
                    </div>
                  </div>

                  {/* Translucent Green Glass Highlight */}
                  <div className="p-4 bg-[#1EA064]/12 backdrop-blur-xs rounded-2xl border border-[#50DC96]/20 space-y-1.5">
                    <span className="text-xs font-bold text-emerald-300 block">Recommended Crop:</span>
                    <p className="text-sm font-extrabold text-white">🌾 Paddy / Rice (धान)</p>
                    <p className="text-xs text-white/80 leading-snug font-normal">
                      High yield potential with current seasonal rainfall and fertile soil profile.
                    </p>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="sm"
                  className="w-full text-xs shadow-md"
                  onClick={handleStartRecommendation}
                >
                  Try With Your Land Details →
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT THE PROJECT SECTION */}
      <section id="about-project" className="py-16 sm:py-20 bg-[#071510] border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center space-y-3 mb-12"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Project Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              What is this project?
            </h2>
            <div className="w-16 h-1 bg-[#0A9F6E] mx-auto rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/12 shadow-2xl space-y-6"
          >
            <p className="text-base text-white/80 leading-relaxed">
              This platform helps farmers make better crop-selection decisions by considering important agricultural information such as:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <Layers className="w-5 h-5" />, label: 'Factor 1', title: 'Available Land Area' },
                { icon: <MapPin className="w-5 h-5" />, label: 'Factor 2', title: 'State & District' },
                { icon: <Compass className="w-5 h-5" />, label: 'Factor 3', title: 'Village Location' },
                { icon: <Sun className="w-5 h-5" />, label: 'Factor 4', title: 'Growing Season' }
              ].map((factor, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur-xs p-4 rounded-2xl border border-white/10 shadow-xs flex items-center gap-3.5 hover:-translate-y-0.5 hover:border-emerald-400/40 transition-all duration-200"
                >
                  <div className="p-2.5 bg-emerald-500/15 text-emerald-400 rounded-xl border border-emerald-400/20">
                    {factor.icon}
                  </div>
                  <div>
                    <h4 className="text-xs text-white/60 font-medium">{factor.label}</h4>
                    <p className="text-sm font-bold text-white">{factor.title}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm text-white/70 leading-relaxed pt-3 border-t border-white/10">
              The goal is to help farmers identify crops that are more suitable for their specific farming conditions, leading to optimized yield and reduced crop selection risk.
            </p>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-16 sm:py-20 bg-[#0B1F18] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center space-y-3 mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Simple 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              How It Works
            </h2>
            <p className="text-sm text-white/70 max-w-lg mx-auto">
              Get crop recommendations in four easy, farmer-friendly steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                icon: <Layers className="w-6 h-6 text-emerald-400" />,
                title: 'Enter Your Farm Details',
                desc: 'Provide your available land area in Acres or Hectares along with your State, District, and Village.'
              },
              {
                step: 2,
                icon: <Sun className="w-6 h-6 text-amber-400" />,
                title: 'Select Your Season',
                desc: 'Choose your agricultural growing season: Kharif (Monsoon), Rabi (Winter), or Zaid (Summer).'
              },
              {
                step: 3,
                icon: <BarChart3 className="w-6 h-6 text-teal-400" />,
                title: 'Get Crop Recommendations',
                desc: 'The system analyzes your geographic and seasonal inputs against agricultural parameters.'
              },
              {
                step: 4,
                icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
                title: 'Make an Informed Decision',
                desc: 'View suitable crop options with match scores, soil requirements, and agronomic guidelines.'
              }
            ].map((stepItem, index) => (
              <motion.div
                key={stepItem.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 relative flex flex-col justify-between group hover:border-emerald-400/40 hover:-translate-y-1 transition-all duration-200 shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-full bg-[#0A9F6E] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                      {stepItem.step}
                    </span>
                    {stepItem.icon}
                  </div>
                  <h3 className="text-base font-bold text-white">{stepItem.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {stepItem.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-16 sm:py-20 bg-[#071510] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center space-y-3 mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Key Advantages
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Platform Features
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <MapPin className="w-5 h-5" />,
                title: 'Location-Based Recommendation',
                desc: "Recommendations are tailored according to the farmer's state, district, and village conditions."
              },
              {
                icon: <Sun className="w-5 h-5" />,
                title: 'Season-Aware Suggestions',
                desc: 'Considers the selected agricultural season (Kharif, Rabi, or Zaid) to suggest season-compatible crops.'
              },
              {
                icon: <ShieldCheck className="w-5 h-5" />,
                title: 'Simple Farmer-Friendly Interface',
                desc: 'Designed with clarity and simplicity so any farmer can easily navigate without complex jargon.'
              },
              {
                icon: <BarChart3 className="w-5 h-5" />,
                title: 'Data-Driven Decisions',
                desc: 'Uses regional agricultural data and land dimensions to support better farming decisions.'
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 hover:border-emerald-400/40 hover:-translate-y-1 transition-all duration-200 shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-400/20">
                  {feature.icon}
                </div>
                <h3 className="text-base font-bold text-white">{feature.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="py-16 bg-gradient-to-r from-[#0B2E21] via-[#07241A] to-[#041B13] text-white relative overflow-hidden border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center mx-auto text-emerald-300 shadow-sm">
            <Sprout className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Ready to find suitable crops for your farm?
          </h2>

          <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto">
            Get instant crop recommendations tailored for your land size, location, and season.
          </p>

          <Button
            variant="primary"
            size="lg"
            id="btn-cta-get-recommendation"
            onClick={handleStartRecommendation}
            className="shadow-xl"
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            Get Recommendation
          </Button>
        </motion.div>
      </section>

      {/* LOGIN PROMPT MODAL */}
      <LoginPromptModal
        isOpen={showLoginPrompt}
        onClose={() => setShowLoginPrompt(false)}
      />
    </div>
  );
};
