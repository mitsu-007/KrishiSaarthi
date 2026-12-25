import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sprout, BookOpen, Sparkles, Droplets, Sun, Bug, ChevronRight } from 'lucide-react';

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

export const LearningPage: React.FC = () => {
  const upcomingTopics = [
    {
      icon: <Droplets className="w-6 h-6 text-blue-400" />,
      title: 'Water Efficient Irrigation',
      description: 'Drip & sprinkler irrigation techniques to maximize yield per drop during dry spells.'
    },
    {
      icon: <Sun className="w-6 h-6 text-amber-400" />,
      title: 'Soil Health & Organic NPK',
      description: 'Simple soil testing practices and organic compost formulas for balanced nutrients.'
    },
    {
      icon: <Bug className="w-6 h-6 text-emerald-400" />,
      title: 'Eco-Friendly Pest Management',
      description: 'Biological traps and natural neem-based sprays to protect crops without harsh chemicals.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#071510] text-white pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto space-y-12"
      >
        {/* Header Banner */}
        <motion.div 
          variants={fadeInUp}
          className="bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/15 shadow-2xl text-center space-y-4 relative overflow-hidden text-white"
        >
          {/* Decorative background glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Plant Badge */}
          <div className="w-16 h-16 rounded-2xl bg-[#0A9F6E] text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-950/40 border border-emerald-400/30">
            <Sprout className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-extrabold tracking-wider uppercase border border-white/15 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Farmer Resource Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Learning Center
            </h1>

            <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed pt-1">
              Explore agricultural guides, crop cultivation roadmaps, best farming practices, and expert resources.
            </p>
          </div>
        </motion.div>

        {/* Published Crop Cultivation Guides */}
        <motion.div variants={fadeInUp} className="space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-black text-white flex items-center justify-center gap-2">
              <Sprout className="w-6 h-6 text-emerald-400" />
              <span>Published Agronomic Guides</span>
            </h2>
            <p className="text-xs text-white/70">
              In-depth production technology, fertilizer schedules, water management, and disease control guides.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link 
              to="/crop-details/rice" 
              className="bg-[#0B1F18]/80 backdrop-blur-md p-6 rounded-3xl border border-white/15 shadow-xl space-y-4 hover:border-emerald-400/60 hover:-translate-y-1 transition-all duration-200 text-white group block relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0A9F6E] flex items-center justify-center text-white shadow-lg">
                    <Sprout className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      Paddy / Rice (धान की खेती)
                    </h3>
                    <span className="text-xs text-emerald-300 font-medium">Complete Kharif Agronomy Roadmap</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Step-by-step nursery preparation, puddling, NPK dose schedule, continuous irrigation stages, and stem borer control.
              </p>
            </Link>

            <Link 
              to="/crop-details/wheat" 
              className="bg-[#0B1F18]/80 backdrop-blur-md p-6 rounded-3xl border border-white/15 shadow-xl space-y-4 hover:border-amber-400/60 hover:-translate-y-1 transition-all duration-200 text-white group block relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center text-white shadow-lg">
                    <Sprout className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      Wheat (गेहूँ की खेती)
                    </h3>
                    <span className="text-xs text-amber-300 font-medium">Complete Rabi Production Guide</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Seed drill sowing rate, CRI root initiation stage, 6 critical irrigations, yellow rust fungicide spray, and weed control.
              </p>
            </Link>
          </div>
        </motion.div>

        {/* Sneak Peek Upcoming Modules */}
        <motion.div 
          variants={fadeInUp}
          className="space-y-6"
        >
          <div className="text-center">
            <h2 className="text-lg font-bold text-white flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <span>Upcoming Guides & Video Modules</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingTopics.map((topic, index) => (
              <div 
                key={index} 
                className="bg-[#0B1F18]/60 backdrop-blur-md p-6 rounded-2xl border border-white/15 shadow-xl space-y-3 hover:border-emerald-400/40 hover:-translate-y-1 transition-all duration-200 text-white"
              >
                <div className="p-3 bg-white/5 rounded-xl w-fit border border-white/10">
                  {topic.icon}
                </div>
                <h3 className="text-sm font-bold text-white">{topic.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{topic.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
