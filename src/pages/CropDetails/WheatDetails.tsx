import React from 'react';
import { motion } from 'motion/react';
import { 
  ExternalLink,
  Calendar,
  Sprout,
  Layers,
  Droplets,
  TrendingUp,
  ShieldCheck,
  CloudSun,
  Wrench,
  AlertTriangle,
  Play
} from 'lucide-react';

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
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

export const WheatDetails: React.FC = () => {
  return (
    <motion.div 
      id="wheat-details-page"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header Wheat Banner Image & Title */}
      <motion.div variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl border border-white/15 overflow-hidden shadow-2xl text-white">
        <div className="relative h-64 sm:h-96 w-full overflow-hidden bg-amber-950/40">
          <img 
            src="/wheat-banner.png" 
            alt="Golden ripe wheat spikes under a clear sunny sky" 
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=1200';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F18] via-[#0B1F18]/40 to-transparent" />
        </div>

        <div className="p-6 sm:p-10 -mt-12 relative z-10 space-y-3 text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Complete Step-by-Step Guide to Wheat Farming
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-3xl mx-auto leading-relaxed">
            A practical handbook for farmers. Learn how to maximize wheat yields step-by-step using zero-tillage machines, critical stage irrigation, balanced nutrient management, and terminal heat protection strategies.
          </p>
        </div>
      </motion.div>

      {/* Sticky Stage Progress Navigation Bar */}
      <div className="sticky top-20 z-30 overflow-x-auto py-2 bg-[#071510]/90 backdrop-blur-md border-y border-white/10 my-4 no-scrollbar">
        <div className="flex items-center gap-2 min-w-max px-2 text-xs font-semibold">
          <a href="#wheat-timeline" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">🗓️ Calendar</a>
          <a href="#wheat-stage-1" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">1. Seed</a>
          <a href="#wheat-stage-2" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">2. Field Prep</a>
          <a href="#wheat-stage-3" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">3. Sowing</a>
          <a href="#wheat-stage-4" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">4. Weed Control</a>
          <a href="#wheat-stage-5" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">5. Nutrition</a>
          <a href="#wheat-stage-6" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">6. Irrigation</a>
          <a href="#wheat-stage-7" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">7. Harvest</a>
          <a href="#wheat-comparison" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">📊 Profits</a>
          <a href="#wheat-dos-donts" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">⚠️ Dos & Don'ts</a>
        </div>
      </div>

      {/* Section 1: Day-to-Day Timeline */}
      <motion.section id="wheat-timeline" variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-emerald-400" />
            <span>Day-by-Day Farming Calendar (DAS Timeline)</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Follow this schedule to know exactly what to do from seed preparation to the final harvest. <em>(DAS = Days After Sowing seeds into the main field)</em>.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm text-white border-collapse">
            <thead>
              <tr className="bg-white/10 text-emerald-300 font-bold border-b border-white/15">
                <th className="p-3.5">Timeline</th>
                <th className="p-3.5">Crop Stage</th>
                <th className="p-3.5">What the Farmer Must Do</th>
                <th className="p-3.5">Soil & Water Condition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day -5 to -1</td>
                <td className="p-3.5">Seed Treatment & Pre-Sowing Irrigation</td>
                <td className="p-3.5 text-white/90">Perform seed grading, treat with fungicides and Azotobacter, and give a pre-sowing irrigation (<em>Palewa</em>) to ensure optimal soil moisture.</td>
                <td className="p-3.5 text-emerald-300">Moist, workable field (crumbly soil)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 0 (DAS)</td>
                <td className="p-3.5">Sowing & Basal Fertilizer</td>
                <td className="p-3.5 text-white/90">Sow seeds using Zero-Till Drill or Happy Seeder directly into paddy stubble at 4–5 cm depth with basal DAP and Potash.</td>
                <td className="p-3.5 text-emerald-300">Moist, firm seedbed</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 20 to 25</td>
                <td className="p-3.5">Crown Root Initiation (CRI) Stage</td>
                <td className="p-3.5 text-white/90"><strong>CRITICAL STEP:</strong> Provide the 1st irrigation (21 DAS) and top-dress the 1st split of Urea + Zinc Sulphate.</td>
                <td className="p-3.5 text-emerald-300">Moist root zone (light irrigation)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 30 to 35</td>
                <td className="p-3.5">Weed Eradication</td>
                <td className="p-3.5 text-white/90">Spray targeted post-emergence weedkillers (Sulfosulfuron / Clodinafop) when broadleaf weeds and <em>Mandusi</em> grass are young (2–4 leaf stage).</td>
                <td className="p-3.5 text-emerald-300">Sufficient soil moisture after CRI irrigation</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 40 to 45</td>
                <td className="p-3.5">Tillering & Jointing Stage</td>
                <td className="p-3.5 text-white/90">Provide 2nd irrigation and apply the 2nd split of Urea to maximize vigorous stem tillering.</td>
                <td className="p-3.5 text-emerald-300">Adequate soil moisture</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 60 to 65</td>
                <td className="p-3.5">Booting & Heading Stage</td>
                <td className="p-3.5 text-white/90">Provide 3rd irrigation; inspect leaf canopy for Yellow Rust pustules or Aphids (Mahoo).</td>
                <td className="p-3.5 text-emerald-300">Continuous soil moisture (avoid waterlogging)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 80 to 85</td>
                <td className="p-3.5">Flowering & Milk Stage</td>
                <td className="p-3.5 text-white/90">Provide 4th critical irrigation; apply 1% NPK (0-0-50) foliar spray to shield crop against premature heat stress.</td>
                <td className="p-3.5 text-emerald-300">Moist soil surface</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 100 to 105</td>
                <td className="p-3.5">Dough & Grain Hardening Stage</td>
                <td className="p-3.5 text-white/90">Provide 5th light irrigation only during calm weather (stop if high winds blow to avoid plant lodging).</td>
                <td className="p-3.5 text-emerald-300">Slight moisture (stop irrigation 10 days before harvest)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 120 to 135</td>
                <td className="p-3.5">Harvesting & Storage</td>
                <td className="p-3.5 text-white/90">Harvest with Combine Harvester when straw turns dry golden-yellow and grains make a crisp cracking sound; dry grain to &lt;12% moisture.</td>
                <td className="p-3.5 text-emerald-300">Dry grain (&lt;12% moisture)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Section 2: Step-by-Step Cultivation Guide */}
      <motion.section variants={fadeInUp} className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <Sprout className="w-6 h-6 text-emerald-400" />
          <span>Step-by-Step Modern Cultivation Guide</span>
        </h2>

        {/* Stage 1 */}
        <div id="wheat-stage-1" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 1: Variety Selection, Density Grading & Bio-Priming</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">⏳ Seed Treatment: 12 Hours</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Expected Benefit: 95%+ Germination & Zero Loose Smut</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Using certified disease-resistant seeds treated with fungicides protects wheat seedlings from soil fungi and root rot.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>High-Yield Certified Varieties:</strong> Choose climate-resilient varieties such as HD-2967, HD-3086 (Pusa Gautami), DBW-187 (Karan Vandana), or DBW-303 (Karan Shivani) for early/timely sowing (Nov 1–15). For late sowing (after Dec 1), select PBW-771 or HD-3059.</li>
            <li><strong>Seed Rate:</strong> Use <strong>40 kg seed per acre</strong> for timely sowing (Nov 1–15). Increase seed rate to <strong>50 kg per acre</strong> for late sowing (December).</li>
            <li><strong>Fungicidal Seed Treatment:</strong> Treat seeds with Carboxin 37.5% + Thiram 37.5% WS (Vitavax Power) @ 2.5 g/kg seed or Tebuconazole 2% DS @ 1.5 g/kg seed to prevent Loose Smut and Flag Smut.</li>
            <li><strong>Bio-Inoculation:</strong> Inoculate treated seeds with <em>Azotobacter</em> and Phosphate Solubilizing Bacteria (PSB) cultures @ 10 g/kg seed to fix atmospheric nitrogen and solubilize soil phosphorus.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0">
                <img src="/seed-treating-drum.png" alt="Rotary Seed Treating Drum" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                <span className="text-sm sm:text-base font-semibold text-white">Rotary Seed Treating Drum</span>
              </div>
              <a href="https://dir.indiamart.com/search.mp?ss=seed+treating+drum" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors shrink-0">
                <span>Buy</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Spending ₹60 per acre on Vitavax seed dressing eliminates Loose Smut completely, saving over 3 quintals/acre of lost yield worth ₹6,500+.
          </div>
        </div>

        {/* Stage 2 */}
        <div id="wheat-stage-2" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 2: Precision Land Preparation & Laser Leveling</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-purple500/20 text-purple-300 border border-purple-400/30">💧 Field Moisture: Palewa (Pre-Sowing Irrigation)</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Diesel Saved: 30% Tillage Diesel Cut</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">A fine, level seedbed guarantees uniform seed germination and prevents standing water yellowing.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Pre-Sowing Irrigation (Palewa):</strong> Apply a heavy pre-sowing irrigation 5–7 days before tillage. Allow the field to dry until the soil is crumbly and workable without sticking to tractor tires.</li>
            <li><strong>Laser Land Leveling:</strong> Level the field with a tractor-mounted Laser Leveler. Perfectly flat fields distribute irrigation water rapidly and eliminate wet low-spots that cause root yellowing.</li>
            <li><strong>Tillage Operation (Conventional Method):</strong> Plow twice with a cultivator followed by 1 pass with a rotavator to produce a fine, crumbly seedbed.</li>
            <li><strong>Zero-Tillage Advantage:</strong> Skip plowing altogether! Sow directly into unplowed harvested paddy fields using a Zero-Till Drill or Happy Seeder. This saves ₹2,500/acre in diesel and retains soil moisture.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/laser-leveler.png" alt="Laser Land Leveler" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Laser Land Leveler</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=laser+land+leveler" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/rotavator.png" alt="Tractor Rotavator" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Tractor Rotavator</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=tractor+rotavator" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Laser land leveling saves 20–25% irrigation water and prevents wheat plants from turning yellow in flooded field hollows.
          </div>
        </div>

        {/* Stage 3 */}
        <div id="wheat-stage-3" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 3: High-Yield Sowing (Zero-Till & Happy Seeder)</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30">📏 Sowing Depth: 4–5 cm | Row Spacing: 20 cm</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Cash Saved: ₹2,500/Acre Fuel Saved</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Sowing at the correct depth and row spacing maximizes sunlight interception and root depth.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Sowing Window:</strong> Optimal sowing time is <strong>November 1 to November 15</strong>. Yields decline by 1.5 quintals/acre for every week sowing is delayed beyond November 25.</li>
            <li><strong>Modern Method 1 – Happy Seeder / Super Seeder:</strong> Cut and lift paddy stubble while sowing wheat seeds and placing fertilizer simultaneously in a single pass. Paddy straw is left on the surface as organic mulch, suppressing weeds and conserving moisture.</li>
            <li><strong>Modern Method 2 – Zero-Till Seed-cum-Fertilizer Drill:</strong> Sow seeds directly into unplowed land at 4–5 cm depth and 20 cm row spacing with inverted-T tynes.</li>
            <li><strong>Seed Depth Rule:</strong> Never sow deeper than 5 cm. Deep sowing reduces seedling emergence speed and weakens early tillers.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/happy-seeder.png" alt="Happy Seeder Machine" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Happy Seeder / Super Seeder</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=happy+seeder" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/zero-till-drill.png" alt="Zero-Till Seed Drill" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Zero-Till Seed Drill</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=zero+till+seed+drill" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Sowing with a Happy Seeder saves 100% of paddy stubble burning fines, saves ₹2,500 in land preparation diesel, and adds 1 quintal extra yield due to straw moisture retention.
          </div>
        </div>

        {/* Stage 4 */}
        <div id="wheat-stage-4" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 4: Target Herbicide Application & Weed Eradication</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">⏳ Spray Window: 30–35 DAS (After 1st Irrigation)</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Yield Protection: 20–30% Yield Recovered</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Weeds like Phalaris minor (<em>Mandusi / Gulli Danda</em>) compete aggressively for fertilizer and sunlight if not controlled early.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Narrow-Leaf Grassy Weeds (<em>Mandusi / Phalaris minor</em>):</strong> Spray Clodinafop-propargyl 15% WP @ 160 g/acre OR Sulfosulfuron 75% WG @ 13.5 g/acre in 120–150 liters of water at 30–35 DAS when weeds are at the 2 to 4 leaf stage.</li>
            <li><strong>Broad-Leaf Weeds (Bathua, Chenopodium, Wild Mustard):</strong> Spray Metsulfuron-methyl 20% WP @ 8 g/acre or 2,4-D Sodium Salt 80% WP @ 250 g/acre at 30–35 DAS.</li>
            <li><strong>Mixed Weed Complex Spray:</strong> Use combination herbicides like Sulfosulfuron + Metsulfuron (Total / Markpower) @ 16 g/acre for broad-spectrum one-pass weed control.</li>
            <li><strong>Spray Nozzle Rule:</strong> Always use a <strong>Flat-Fan / Flood-Jet nozzle</strong> with a battery sprayer for uniform herbicide coverage. <em>Never use hollow-cone nozzles for weed control.</em></li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0">
                <img src="/knapsack-sprayer.png" alt="Knapsack Battery Sprayer with Flat-Fan Nozzle" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                <span className="text-sm sm:text-base font-semibold text-white">Knapsack Battery Sprayer (Flat-Fan Nozzle)</span>
              </div>
              <a href="https://dir.indiamart.com/search.mp?ss=battery+knapsack+sprayer" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors shrink-0">
                <span>Buy</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Spraying herbicide at the 2–4 leaf weed stage requires 30% less chemical dose and protects up to 5 quintals/acre of lost grain yield.
          </div>
        </div>

        {/* Stage 5 */}
        <div id="wheat-stage-5" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 5: Balanced Precision Nutrient Management</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">⏳ Dosage Target: 120:60:40 kg N:P:K per Hectare</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Grain Filling: 15% Bigger Kernels</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Precision fertilizer split timing ensures lush green tillers without causing plants to fall over during spring winds.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Basal Application (At Sowing):</strong> Drill 50 kg DAP + 25 kg MOP (Muriate of Potash) per acre along with seeds using the seed drill. If DAP is unavailable, apply 150 kg Single Super Phosphate (SSP) + 35 kg Urea.</li>
            <li><strong>First Top Dressing (CRI Stage - 21 DAS):</strong> Broadcast 45 kg Urea + 10 kg Zinc Sulphate (21%) per acre immediately before the 1st irrigation.</li>
            <li><strong>Second Top Dressing (Jointing Stage - 45 DAS):</strong> Broadcast remaining 45 kg Urea per acre before the 2nd irrigation.</li>
            <li><strong>Terminal Heat Spray (Flowering / Grain Filling Stage - 85 DAS):</strong> Spray 1% Potassium Nitrate (13-0-45) @ 1.5 kg in 150 liters of water per acre to shield filling grains from late hot winds.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0">
                <img src="/fertilizer-broadcaster.png" alt="Manual / Battery Fertilizer Broadcaster" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                <span className="text-sm sm:text-base font-semibold text-white">Fertilizer Broadcaster Machine</span>
              </div>
              <a href="https://dir.indiamart.com/search.mp?ss=fertilizer+broadcaster" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors shrink-0">
                <span>Buy</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Applying 10 kg Zinc Sulphate with the 1st Urea top-dressing increases tiller count per plant by 25% and improves grain shine.
          </div>
        </div>

        {/* Stage 6 */}
        <div id="wheat-stage-6" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 6: Critical Stage Irrigation & Water Management</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30">💧 Total Irrigations: 4 to 6 Light Irrigations</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Yield Impact: 40% Yield Dependent on CRI Water</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Wheat requires water at specific growth milestones. Missing irrigation during critical stages permanently lowers grain yield.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Stage 1 - Crown Root Initiation (CRI - 20 to 25 DAS):</strong> <em>MOST CRITICAL IRRIGATION!</em> Crown roots form 2 cm below soil surface. Delaying this irrigation by even 7 days causes permanent tiller loss.</li>
            <li><strong>Stage 2 - Tillering Stage (40 to 45 DAS):</strong> Essential for stem elongation and secondary tiller development.</li>
            <li><strong>Stage 3 - Jointing / Boot Stage (60 to 65 DAS):</strong> Supports earhead development inside the leaf sheath.</li>
            <li><strong>Stage 4 - Flowering Stage (80 to 85 DAS):</strong> Ensures complete flower pollination and kernel setting.</li>
            <li><strong>Stage 5 - Milk / Dough Stage (100 to 105 DAS):</strong> Fills kernels with starch. <em>Warning: Never irrigate on windy March days to prevent crop lodging (falling over).</em></li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/sprinkler-pipes.png" alt="Micro-Sprinkler Irrigation Pipe System" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Sprinkler Irrigation Pipes</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=sprinkler+irrigation+system" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/water-pump.png" alt="Agriculture Water Pump" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Agriculture Water Pump</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=agriculture+water+pump" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Sprinkler irrigation saves 35% water compared to flood irrigation and lowers field micro-climate temperature by 2°C during hot spring spells.
          </div>
        </div>

        {/* Stage 7 */}
        <div id="wheat-stage-7" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 7: Mechanized Harvesting, Threshing & Safe Storage</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/30">⚖️ Safe Grain Moisture: &lt;12% Max</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Grain Protection: Zero Storage Weevils</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Timely harvesting prevents grain shattering losses, while hermetic storage protects against storage weevils.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Harvest Readiness Signal:</strong> Harvest when straw and spikelets turn golden-yellow, leaves dry up completely, and grain makes a crisp cracking sound when bitten (grain moisture &lt;15%).</li>
            <li><strong>Modern Harvesting – Combine Harvester:</strong> Cuts, threshes, and cleans wheat grains in a single continuous field operation within 45 minutes per acre.</li>
            <li><strong>Straw Management – Straw Reaper:</strong> Follow the combine harvester with a tractor straw reaper to collect and chop standing wheat stubble into fine animal fodder (<em>Bhoosa</em>), adding ₹3,000–₹4,000 extra income per acre.</li>
            <li><strong>Hermetic Safe Storage:</strong> Sun-dry harvested grains down to **below 12% moisture**. Pack grains into multi-layer Hermetic PICS bags or dry steel silos. Mix 1 kg neem leaf powder per 100 kg grain for natural insect repellency.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/combine-harvester.png" alt="Combine Harvester" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Combine Harvester</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=wheat+combine+harvester" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/moisture-meter.png" alt="Digital Grain Moisture Meter" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Digital Moisture Meter</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=grain+moisture+meter" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/pics-bag.png" alt="Hermetic Storage PICS Bag" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Hermetic PICS Bags</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=pics+bags" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Running a straw reaper after the combine harvester generates 10–12 quintals of dry straw fodder (<em>Bhoosa</em>) per acre, adding ₹3,500+ extra cash profit.
          </div>
        </div>
      </motion.section>

      {/* Section 3: Comparison */}
      <motion.section id="wheat-comparison" variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            <span>Traditional vs. Modern High-Profit Method Comparison</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            See how adopting modern precision farming practices directly reduces costs, saves time, and boosts take-home net profit per acre.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm text-white border-collapse">
            <thead>
              <tr className="bg-white/10 text-emerald-300 font-bold border-b border-white/15">
                <th className="p-3.5">Cultivation Aspect</th>
                <th className="p-3.5">Traditional Farming Method</th>
                <th className="p-3.5">Modern High-Profit Method</th>
                <th className="p-3.5">Direct Financial & Yield Benefit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Land Preparation</td>
                <td className="p-3.5 text-white/80">3–4 cultivator plowings + rotavator + manual planking</td>
                <td className="p-3.5 text-white font-medium"><strong>Zero-Tillage</strong> directly into stubble OR 1 pass Laser Leveling</td>
                <td className="p-3.5 text-emerald-300">Saves <strong>₹2,000–₹2,500/acre</strong> in tractor diesel and 2 days time.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Sowing & Seed Rate</td>
                <td className="p-3.5 text-white/80">Manual broadcasting or basic seed drill (50 kg seed/acre)</td>
                <td className="p-3.5 text-white font-medium"><strong>Happy Seeder / Super Seeder</strong> with inclined plate metering (40 kg/acre)</td>
                <td className="p-3.5 text-emerald-300">Saves <strong>10 kg seed/acre (₹300)</strong>; guarantees uniform 20 cm row spacing.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Stubble Management</td>
                <td className="p-3.5 text-white/80">Burning paddy straw in field (causes smoke pollution & loss of soil carbon)</td>
                <td className="p-3.5 text-white font-medium">In-situ straw mulching with <strong>Happy Seeder / Smart Seeder</strong></td>
                <td className="p-3.5 text-emerald-300">Retains organic carbon, conserves soil moisture, and avoids government fines.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">First Irrigation (CRI)</td>
                <td className="p-3.5 text-white/80">Delayed or excessive flood irrigation causing yellowing</td>
                <td className="p-3.5 text-white font-medium">Light irrigation precisely at <strong>21 DAS</strong> + Zinc Sulphate split</td>
                <td className="p-3.5 text-emerald-300">Prevents seedling yellowing and boosts primary tiller count by <strong>25%</strong>.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Weed Control</td>
                <td className="p-3.5 text-white/80">Late hand weeding or wrong herbicide spraying with cone nozzles</td>
                <td className="p-3.5 text-white font-medium">Targeted post-emergence spray at <strong>2–4 leaf stage</strong> with Flat-Fan nozzles</td>
                <td className="p-3.5 text-emerald-300">Eradicates resistant <em>Mandusi</em> grass and recovers <strong>3–5 quintals/acre</strong> lost yield.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Fertilizer Application</td>
                <td className="p-3.5 text-white/80">Broadcasting DAP on top of dry soil; excessive single urea dose</td>
                <td className="p-3.5 text-white font-medium">Drilling DAP below seed + <strong>Split Nitrogen top-dressing</strong></td>
                <td className="p-3.5 text-emerald-300">Improves phosphorus efficiency by <strong>30%</strong> and prevents crop lodging.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Terminal Heat Management</td>
                <td className="p-3.5 text-white/80">No heat protection during hot March spells (grains shrivel)</td>
                <td className="p-3.5 text-white font-medium">Foliar spray of <strong>1% Potassium Nitrate (13-0-45)</strong> at flowering</td>
                <td className="p-3.5 text-emerald-300">Prevents grain shriveling and protects <strong>2–3 quintals/acre</strong> under hot March winds.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Straw Recovery</td>
                <td className="p-3.5 text-white/80">Straw burnt or wasted in field</td>
                <td className="p-3.5 text-white font-medium">Straw collection using tractor-driven <strong>Straw Reaper</strong></td>
                <td className="p-3.5 text-emerald-300">Generates <strong>10–12 quintals Bhoosa fodder</strong> worth <strong>₹3,000–₹4,000 extra cash</strong>.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Net Financial Outcome</td>
                <td className="p-3.5 text-white/80">High input expenses with moderate yield (18–20 quintals/acre)</td>
                <td className="p-3.5 text-white font-bold"><strong>Lower expenses with top yield (24–28 quintals/acre + straw income)</strong></td>
                <td className="p-3.5 text-emerald-400 font-bold"><strong>Increases net profit by ₹12,000 – ₹15,500+ per acre.</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bottom Line Callout */}
        <div className="p-5 bg-emerald-500/15 rounded-2xl border border-emerald-400/30 space-y-3">
          <span className="px-3 py-1 rounded-full bg-emerald-600 text-white font-bold text-xs inline-block">💰 The Bottom Line for Farmers</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="font-bold text-white block">Traditional Method</span>
              <p className="text-white/70">Cost/Acre: ~₹15,200 | Yield: 19 Qtl</p>
              <strong className="text-white block mt-1">Net: ~₹31,000 / acre</strong>
            </div>
            <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
              <span className="font-bold text-emerald-300 block">Modern Zero-Till Method</span>
              <p className="text-white/80">Cost/Acre: ~₹9,800 | Yield: 26 Qtl + Straw</p>
              <strong className="text-emerald-300 block mt-1">Net: ~₹46,500 / acre</strong>
            </div>
            <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-400/40 text-emerald-300">
              <span className="font-bold block">Net Farmer Gain</span>
              <p className="text-white/80">Lower diesel costs + higher grain & straw sale</p>
              <strong className="text-emerald-400 text-base block mt-1">+₹15,500 per acre</strong>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Section 4: Integrated Pest & Disease Protection */}
      <motion.section variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span>Integrated Pest & Disease Protection</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Inspect fields once a week during cool winter months to detect rust and aphids early.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm text-white border-collapse">
            <thead>
              <tr className="bg-white/10 text-emerald-300 font-bold border-b border-white/15">
                <th className="p-3.5">Pest or Disease</th>
                <th className="p-3.5">What It Looks Like</th>
                <th className="p-3.5">Chemical Treatment</th>
                <th className="p-3.5">Organic / Preventive Remedy</th>
                <th className="p-3.5">Required Equipment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Yellow (Stripe) Rust</td>
                <td className="p-3.5 text-white/80">Bright yellow powdery stripes running along leaf blades in cool weather</td>
                <td className="p-3.5 text-emerald-300">Spray Propiconazole 25% EC (200 ml/acre) in 200 L water</td>
                <td className="p-3.5 text-white/80">Grow resistant varieties (HD-3086, DBW-187); avoid excess nitrogen</td>
                <td className="p-3.5 text-white/70">Knapsack sprayer with hollow-cone nozzle</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Loose Smut</td>
                <td className="p-3.5 text-white/80">Earheads turn into black powdery spore masses instead of wheat grains</td>
                <td className="p-3.5 text-emerald-300">Fungicidal Seed Treatment with Vitavax Power (2.5 g/kg seed) before sowing</td>
                <td className="p-3.5 text-white/80">Solar heat seed treatment in May-June (soak seeds for 4 hours, sun-dry on hot roof)</td>
                <td className="p-3.5 text-white/70">Seed treating drum</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Wheat Aphids (Mahoo)</td>
                <td className="p-3.5 text-white/80">Tiny green/black insects sucking sap from ears, leaving sticky honeydew</td>
                <td className="p-3.5 text-emerald-300">Spray Imidacloprid 17.8% SL (50 ml/acre) OR Thiamethoxam 25% WG (80 g/acre)</td>
                <td className="p-3.5 text-white/80">Conserve natural ladybird beetles; spray 5% Neem seed kernel extract</td>
                <td className="p-3.5 text-white/70">Battery knapsack sprayer</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Termites (Deemak)</td>
                <td className="p-3.5 text-white/80">Drying plants that pull out easily from soil with roots eaten away</td>
                <td className="p-3.5 text-emerald-300">Mix Chlorpyrifos 20% EC (1 Liter/acre) with sand and broadcast before irrigation</td>
                <td className="p-3.5 text-white/80">Apply well-rotted FYM (never un-rotted manure); treat seed with Imidacloprid</td>
                <td className="p-3.5 text-white/70">Fertilizer broadcaster drum</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Section 5: Weather Risk */}
      <motion.section variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <CloudSun className="w-6 h-6 text-emerald-400" />
            <span>Weather & Climate Risk Management</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Practical field actions to protect your wheat crop during sudden winter weather fluctuations.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm text-white border-collapse">
            <thead>
              <tr className="bg-white/10 text-emerald-300 font-bold border-b border-white/15">
                <th className="p-3.5">Weather Challenge</th>
                <th className="p-3.5">Danger to Crop</th>
                <th className="p-3.5">How to Protect the Crop</th>
                <th className="p-3.5">Tools Needed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Terminal Heat Stress (&gt;32°C in Feb/March)</td>
                <td className="p-3.5 text-white/80">Grains dry out prematurely, leading to light, shriveled kernels and 20% yield loss</td>
                <td className="p-3.5 text-white/90">Spray 1% Potassium Nitrate (13-0-45) or 0.2% Salicylic Acid at earhead emergence; provide light micro-sprinkler irrigation</td>
                <td className="p-3.5 text-emerald-300">Battery sprayer, Sprinkler set</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Late Winter Frost (Tala / Ground Frost)</td>
                <td className="p-3.5 text-white/80">Freezes plant sap inside flowering spikelets, causing sterile earheads</td>
                <td className="p-3.5 text-white/90">Apply a light evening irrigation when night frost is predicted; burn dry weeds along field boundaries to create protective smoke cover</td>
                <td className="p-3.5 text-emerald-300">Water pump, Boundary smoke line</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Spring Thunderstorms & High Winds (March)</td>
                <td className="p-3.5 text-white/80">Heavy plants collapse (lodging) in flooded soil, rotting ears on damp ground</td>
                <td className="p-3.5 text-white/90"><strong>Stop irrigation immediately</strong> if weather forecast predicts high winds; avoid late heavy nitrogen top-dressing</td>
                <td className="p-3.5 text-emerald-300">Weather forecast app monitoring</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Section 6: Equipment Toolkit */}
      <motion.section variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Wrench className="w-6 h-6 text-emerald-400" />
            <span>Equipment Toolkit: Small-Scale vs. Commercial Farming</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Choose equipment based on farm size, available budget, and local machinery rental centers.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm text-white border-collapse">
            <thead>
              <tr className="bg-white/10 text-emerald-300 font-bold border-b border-white/15">
                <th className="p-3.5">Farming Phase</th>
                <th className="p-3.5">Small-Scale / Budget Toolkit</th>
                <th className="p-3.5">Large-Scale / Mechanized Toolkit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Field Preparation</td>
                <td className="p-3.5 text-white/80">Cultivator plowing, wooden leveling plank, manual spade</td>
                <td className="p-3.5 text-emerald-300 font-medium">Laser Land Leveler, Heavy Rotavator, Disc Harrow</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Planting & Sowing</td>
                <td className="p-3.5 text-white/80">Manual seed drill / ferti-seed drill attached to tractor</td>
                <td className="p-3.5 text-emerald-300 font-medium">Happy Seeder, Super Seeder, Zero-Till Seed Drill</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Weeding & Spraying</td>
                <td className="p-3.5 text-white/80">16L Battery Knapsack Sprayer with Flat-Fan Nozzle</td>
                <td className="p-3.5 text-emerald-300 font-medium">Tractor-mounted Boom Sprayer, Agricultural Drone Sprayer</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Irrigation Setup</td>
                <td className="p-3.5 text-white/80">Flexible HDPE delivery pipes, earthen channel furrows</td>
                <td className="p-3.5 text-emerald-300 font-medium">Portable Aluminum Sprinkler Pipe System with rainguns</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Harvesting & Storage</td>
                <td className="p-3.5 text-white/80">Serrated sickles, stationary tractor thresher, PICS bags</td>
                <td className="p-3.5 text-emerald-300 font-medium">Self-propelled Combine Harvester, Straw Reaper, Steel Silos</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Section 7: Dos & Don'ts Checklist */}
      <motion.section id="wheat-dos-donts" variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-400" />
            <span>Visual Dos & Don'ts Field Checklist</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Keep these high-contrast field rules in mind to protect your harvest from avoidable yield and financial losses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Card 1 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Broadcasting seeds on untilled or dry soil</h4>
            <p className="text-white/80">Leads to poor soil contact, seed destruction by birds, and uneven, patchy plant population.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Sow at 4 to 5 cm depth in moist seedbed</h4>
            <p className="text-white/80">Use a zero-till drill or Happy Seeder after pre-sowing irrigation (<em>Palewa</em>) for 95%+ germination.</p>
          </div>

          {/* Card 2 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Missing the Crown Root Initiation (CRI) irrigation</h4>
            <p className="text-white/80">Delaying water beyond 25 DAS shrinks crown roots permanently and cuts tillers by over 30%.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Irrigate precisely at 20 to 25 Days After Sowing</h4>
            <p className="text-white/80">Provide a light first irrigation paired with Urea + Zinc Sulphate top-dressing.</p>
          </div>

          {/* Card 3 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Broadcasting Urea during the heading/flowering stage</h4>
            <p className="text-white/80">Triggers lush top growth that causes heavy plants to fall over (lodging) under March winds.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Complete all Urea application by 45 to 50 DAS</h4>
            <p className="text-white/80">Use 1% Potassium Nitrate foliar spray late in the season to protect grains from heat stress.</p>
          </div>

          {/* Card 4 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Flooding fields during stormy March winds</h4>
            <p className="text-white/80">Wet soil loses root grip, causing heavy grain-filled plants to flatten completely on the ground.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Irrigate only on calm, wind-free days</h4>
            <p className="text-white/80">Check weather forecasts and stop irrigation 10 to 12 days prior to full harvesting.</p>
          </div>

          {/* Card 5 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Using hollow-cone spray nozzles for weed control</h4>
            <p className="text-white/80">Creates fine drifting mist that leaves weeds unsprayed and damages nearby broadleaf crops.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Use Flat-Fan / Flood-Jet nozzles for herbicide spraying</h4>
            <p className="text-white/80">Delivers an even, unbroken spray sheet that covers 100% of weed foliage.</p>
          </div>

          {/* Card 6 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Storing wheat grains with over 12% moisture</h4>
            <p className="text-white/80">Attracts rice weevils (<em>Susu</em>), causes internal heat buildup, and rots stored grain.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Sun-dry grain below 12% moisture before packing</h4>
            <p className="text-white/80">Pack in airtight hermetic PICS bags with dried neem leaves for 100% chemical-free protection.</p>
          </div>
        </div>
      </motion.section>

      {/* Section 8: Video Guide */}
      <motion.section variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Play className="w-6 h-6 text-emerald-400" />
            <span>Video Guide: Modern Wheat Cultivation & Super Seeder Technology</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Watch this video guide demonstrating zero-till sowing, Happy Seeder stubble management, and high-yield harvesting techniques.
          </p>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
          <iframe 
            src="https://www.youtube.com/embed/5O6uAeoL_g8" 
            title="Wheat Farming Complete Guide Video" 
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          />
        </div>
      </motion.section>
    </motion.div>
  );
};
