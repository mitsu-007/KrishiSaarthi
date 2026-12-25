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

export const RiceDetails: React.FC = () => {
  return (
    <motion.div 
      id="rice-details-page"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header Rice Banner Image & Title */}
      <motion.div variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl border border-white/15 overflow-hidden shadow-2xl text-white">
        <div className="relative h-64 sm:h-96 w-full overflow-hidden bg-emerald-950/40">
          <img 
            src="/rice-banner.png" 
            alt="Freshly harvested golden rice grains and bowl in a sunny paddy field" 
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1200';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F18] via-[#0B1F18]/40 to-transparent" />
        </div>

        <div className="p-6 sm:p-10 -mt-12 relative z-10 space-y-3 text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Complete Step-by-Step Guide to Rice Farming
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-3xl mx-auto leading-relaxed">
            A practical handbook for farmers. Learn how to grow high-yielding paddy step-by-step using modern water-saving techniques, correct tools, balanced fertilizer management, and simple weather protection tips.
          </p>
        </div>
      </motion.div>

      {/* Sticky Stage Progress Navigation Bar */}
      <div className="sticky top-20 z-30 overflow-x-auto py-2 bg-[#071510]/90 backdrop-blur-md border-y border-white/10 my-4 no-scrollbar">
        <div className="flex items-center gap-2 min-w-max px-2 text-xs font-semibold">
          <a href="#rice-timeline" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">🗓️ Calendar</a>
          <a href="#rice-stage-1" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">1. Seed</a>
          <a href="#rice-stage-2" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">2. Nursery</a>
          <a href="#rice-stage-3" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">3. Field Prep</a>
          <a href="#rice-stage-4" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">4. Planting</a>
          <a href="#rice-stage-5" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">5. Nutrition</a>
          <a href="#rice-stage-6" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">6. Water</a>
          <a href="#rice-stage-7" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">7. Harvest</a>
          <a href="#rice-comparison" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">📊 Profits</a>
          <a href="#rice-dos-donts" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 text-white border border-white/10 transition-colors">⚠️ Dos & Don'ts</a>
        </div>
      </div>

      {/* Section 1: Day-to-Day Timeline */}
      <motion.section id="rice-timeline" variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-emerald-400" />
            <span>Day-by-Day Farming Calendar (DAT Timeline)</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Follow this schedule to know exactly what to do from seed preparation to the final harvest. <em>(DAT = Days After Transplanting seedlings into the main field)</em>.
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
                <td className="p-3.5 font-bold">Day -25 to -20</td>
                <td className="p-3.5">Seed Selection & Nursery</td>
                <td className="p-3.5 text-white/90">Perform the salt water test, treat seeds with fungicide/bio-agent, sprout them, and sow in nursery beds.</td>
                <td className="p-3.5 text-emerald-300">Soft, moist soil (no standing water)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day -7 to -1</td>
                <td className="p-3.5">Main Field Prep</td>
                <td className="p-3.5 text-white/90">Plow dry soil, flood with water, churn into mud (puddle), and level evenly with a laser leveler.</td>
                <td className="p-3.5 text-emerald-300">5–10 cm standing water</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 0 (DAT)</td>
                <td className="p-3.5">Transplanting / Sowing</td>
                <td className="p-3.5 text-white/90">Move 20–25 day seedlings to field (or direct-drill DSR seeds in moist soil).</td>
                <td className="p-3.5 text-emerald-300">Thin layer of water (2–3 cm)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 1 to 3</td>
                <td className="p-3.5">Weed Prevention</td>
                <td className="p-3.5 text-white/90">Spray or spread pre-emergence weed medicine in shallow water to form an unbroken protective barrier.</td>
                <td className="p-3.5 text-emerald-300">Keep 2–3 cm water for 48 hours</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 20 to 25</td>
                <td className="p-3.5">Tiller Growth (Branching)</td>
                <td className="p-3.5 text-white/90">Run a cono-weeder between rows to aerate roots; apply 1st top-dressing split of Urea.</td>
                <td className="p-3.5 text-emerald-300">3–5 cm water depth</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 45 to 50</td>
                <td className="p-3.5">Panicle Initiation (Head Formation)</td>
                <td className="p-3.5 text-white/90">Check leaf color with LCC; apply final Urea split + Potash to build heavy grain heads.</td>
                <td className="p-3.5 text-emerald-300">Maintain steady 3–5 cm water</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 70 to 80</td>
                <td className="p-3.5">Flowering & Milking</td>
                <td className="p-3.5 text-white/90">Keep soil consistently moist so grains fill fully; inspect plant bases for insect pests.</td>
                <td className="p-3.5 text-emerald-300">Keep moist (never let soil dry out)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 100 to 110</td>
                <td className="p-3.5">Grain Hardening</td>
                <td className="p-3.5 text-white/90"><strong>Drain all water completely</strong> 10–12 days before harvest so grains ripen evenly.</td>
                <td className="p-3.5 text-emerald-300">Dry soil surface</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Day 115 to 125</td>
                <td className="p-3.5">Harvest & Storage</td>
                <td className="p-3.5 text-white/90">Harvest when 80–85% of panicles turn golden yellow; dry grain down to 12–14% moisture.</td>
                <td className="p-3.5 text-emerald-300">Dry grain (12–14% moisture)</td>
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
        <div id="rice-stage-1" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 1: Seed Selection, Density Grading & Bio-Priming</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">⏳ Total Time: 24–36 Hours</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Expected Benefit: 95%+ Seed Sprouting</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Healthy seeds establish strong roots and prevent seed-borne fungal infections like blast and bakanae (foot rot).</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Salt Water Test (Density Test):</strong> Dissolve common salt in water until a fresh egg floats to the top (10% salinity). Add seeds to the water. Throw away empty, lightweight seeds that float. Retain the heavy seeds that sink to the bottom and wash them 3 times with fresh water to remove salt residues.</li>
            <li><strong>Modern Bio-Priming & Fungicide Dressing:</strong> Soak sunken seeds for 24 hours in water mixed with Carbendazim (2 g/kg seed) or an organic bio-agent like <em>Trichoderma viride</em> / <em>Pseudomonas fluorescens</em> (10 g/kg seed).</li>
            <li><strong>Sprouting:</strong> Wrap soaked seeds in moist jute bags and keep them in a warm, dark room for 24 to 36 hours until white rootlets (1–2 mm) emerge.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0">
                <img src="/seed-sieve-drum.png" alt="Seed Grading Sieve and Soaking Drum" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                <span className="text-sm sm:text-base font-semibold text-white">Seed Grading Sieve & Soaking Drum</span>
              </div>
              <a href="https://dir.indiamart.com/search.mp?ss=seed+grading+sieve" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors shrink-0">
                <span>Buy</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Spending ₹50 on salt testing and bio-priming eliminates seedling root rot and saves up to ₹1,200/acre in emergency fungicidal field sprays later.
          </div>
        </div>

        {/* Stage 2 */}
        <div id="rice-stage-2" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 2: High-Efficiency Nursery Management</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">⏳ Nursery Age: 20–25 Days</span>
              <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30">💧 Water Depth: Moist / Saturated Bed</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Labor Saving: 60% Nursery Cost Saved</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">A well-managed nursery ensures robust seedlings that recover quickly from transplanting shock.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Nursery Size:</strong> Allocate roughly 1/10th the area of your planned main field (400 m² nursery per acre).</li>
            <li><strong>Modern Method – Mat Nursery (For Machine Planting):</strong> Spread plastic sheets on flat ground and place perforated seedling trays. Fill trays with a 70:30 sifted soil-and-vermicompost blend, sow 120–140 g sprouted seeds per tray, and cover lightly with fine soil dust. These uniform mats can be loaded directly into mechanical transplanters.</li>
            <li><strong>Traditional Raised Beds:</strong> Prepare raised soil beds (1 to 1.5 m wide) with 30 cm drainage channels between them.</li>
            <li><strong>Transplanting Window:</strong> Seedlings are ready at <strong>20 to 25 days old</strong> (when seedlings have 4 to 5 green leaves). Avoid transplanting seedlings older than 30 days, as their tillering ability drops significantly.</li>
          </ul>

          {/* Stage 2 */}
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/seedling-tray.png" alt="Plastic Seedling Nursery Tray" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Plastic Seedling Trays</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=paddy+seedling+trays" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/sprinkler-can.png" alt="Sprinkler Hose / Rose-Can" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Sprinkler Can / Rose-Can</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=watering+can+for+agriculture" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Seedling trays yield uniform root-mats that load into transplanters in seconds, slashing manual nursery-uprooting costs by over 70%.
          </div>
        </div>

        {/* Stage 3 */}
        <div id="rice-stage-3" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 3: Field Preparation & Precision Laser Leveling</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30">💧 Puddling Depth: 5–10 cm Standing Water</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Water Saving: 25% Pumping Diesel Saved</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Proper soil structure retains moisture in the root zone and suppresses early weed emergence.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Primary Summer Tillage:</strong> Plow dry soil 3 weeks early using a disc or mouldboard plough to bury stubble, destroy weed roots, and expose pest pupae to hot sunlight.</li>
            <li><strong>Modern Method – Precision Laser Land Leveling:</strong> Use a tractor-mounted laser leveler to make the field completely flat (0% slope). This single operation saves up to 25% irrigation water, improves fertilizer distribution, and prevents water pooling.</li>
            <li><strong>Wet Puddling:</strong> Inundate the field with 5–10 cm water. Churn the soil with a tractor-mounted puddler or rotavator attachment until it turns into a smooth, impervious mud paste that prevents water from draining away underground.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/tractor-puddler.png" alt="Tractor with Puddler Attachment" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Tractor with Puddler / Rotavator</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=tractor+puddler" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/laser-leveler.png" alt="Laser Land Leveler" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Laser Land Leveler</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=laser+land+leveler" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Laser land leveling costs around ₹800–₹1,000/acre to hire but saves ₹1,800+ in pumping diesel and stops fertilizer runoff dead in its tracks.
          </div>
        </div>

        {/* Stage 4 */}
        <div id="rice-stage-4" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 4: Crop Establishment (DSR vs. Mechanical Transplanting)</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30">💧 Field Water: 2–3 cm Shallow (or Moist for DSR)</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Cash Saved: ₹3,500/Acre on Labor</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Choose the planting method that maximizes labor savings and water efficiency on your farm.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Modern Method 1 – Direct Seeded Rice (DSR):</strong> The most profitable technique for medium-to-light soils. Bypass the nursery stage entirely. Sow treated seeds directly into moist, unpuddled soil using a zero-till seed drill with inclined plate meters at 2–3 cm depth and 20 cm row spacing. DSR saves up to 30% water and eliminates transplanting labor expenses.</li>
            <li><strong>Modern Method 2 – Mechanical Rice Transplanter:</strong> Best for heavy clay soils where puddling is standard. A self-propelled machine plants tray-grown seedling mats in straight rows at a uniform depth of 2 cm. One machine plants 4 to 5 acres a day, cutting labor needs by 70% and ensuring uniform 20 cm × 15 cm plant spacing.</li>
            <li><strong>Manual Line Planting:</strong> Plant 2–3 seedlings per spot at a shallow depth of 2–3 cm using guide ropes.</li>
          </ul>

          {/* Stage 4 */}
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/rice-transplanter.png" alt="Mechanical Rice Transplanter" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Mechanical Rice Transplanter</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=paddy+transplanter" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/dsr-seed-drill.png" alt="Zero-Till DSR Seed Drill" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Zero-Till DSR Seed Drill</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=dsr+seed+drill" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> DSR cuts manual labor costs by ₹3,500/acre and matures 7–10 days earlier, allowing timely planting of your next winter crop.
          </div>
        </div>

        {/* Stage 5 */}
        <div id="rice-stage-5" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 5: Precision Nutrient Management & Weed Control</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30">⏳ Timing Window: 20 to 50 DAT Splits</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Input Saving: 25% Urea Bags Saved</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Feeding the crop based on plant demand prevents lodging and cuts unnecessary chemical costs.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Nutrient Application Protocol (Standard 120:60:40 kg N:P₂O₅:K₂O per hectare):</strong>
              <ul className="list-circle list-inside pl-4 mt-1 space-y-1 text-white/80">
                <li><strong>Basal (At Final Puddling/Sowing):</strong> Apply 100% of Phosphorus (SSP/DAP), 50% of Potassium (MOP), 25% of Nitrogen (Urea), and 25 kg/ha Zinc Sulphate (21% Zn). <em>Never mix Zinc Sulphate directly with DAP in the same container.</em></li>
                <li><strong>Active Tillering Split (20–25 DAT):</strong> Top-dress 50% of total Nitrogen as Urea during morning hours.</li>
                <li><strong>Panicle Initiation Split (45–50 DAT):</strong> Top-dress the remaining 25% Nitrogen along with the remaining 50% Potassium.</li>
              </ul>
            </li>
            <li><strong>Modern Tool – Leaf Color Chart (LCC):</strong> Compare the greenness of top leaves against a standard 4-panel LCC strip weekly. Top-dress Urea only when leaf color falls below panel #4. This prevents nitrogen over-application and reduces urea bills by 20–25%.</li>
            <li><strong>Integrated Weed Control:</strong> Apply a pre-emergence herbicide (Pretilachlor 50% EC @ 500 ml/acre) within 3 days of transplanting in a thin water layer. Follow up at 20 and 40 DAT by running a rotary cono-weeder between rows to bury weeds as organic green manure.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/cono-weeder.png" alt="Rotary Cono-Weeder" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Rotary Cono-Weeder</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=cono+weeder" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/knapsack-sprayer.png" alt="Knapsack Battery Sprayer" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Knapsack Battery Sprayer</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=battery+knapsack+sprayer" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/leaf-color-chart.png" alt="Leaf Color Chart" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Leaf Color Chart (LCC)</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=leaf+color+chart" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> Using a ₹100 Leaf Color Chart (LCC) avoids over-fertilizing with urea, saving ₹800/acre in fertilizer costs and preventing stem lodging.
          </div>
        </div>

        {/* Stage 6 */}
        <div id="rice-stage-6" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 6: Water Management via Alternate Wetting and Drying (AWD)</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30">💧 Irrigation Rule: AWD Pani Pipe Monitoring</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Fuel Reduction: 30% Pumping Hours Cut</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Continuous deep flooding is unnecessary and wastes water and pumping fuel.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Root Establishment (Day 1 to 10):</strong> Maintain a shallow 2–3 cm water layer to help roots anchor firmly.</li>
            <li><strong>Modern Method – Alternate Wetting and Drying (AWD):</strong> Install a 30 cm long, 15 cm diameter perforated PVC pipe (<em>Pani Pipe</em>) 15 cm deep into the soil. Re-flood the field to 5 cm depth only when the water level inside the pipe drops 15 cm below the soil surface. This reduces water and pumping fuel costs by 25–30% with zero yield loss.</li>
            <li><strong>Pre-Harvest Drainage:</strong> Completely drain standing water <strong>10 to 12 days before harvest</strong> so the soil firms up and the crop ripens uniformly.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/pani-pipe.png" alt="Perforated PVC AWD Pipe" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Perforated PVC Pani Pipe</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=pvc+perforated+pipe" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/water-pump.png" alt="Irrigation Water Pump" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Irrigation Water Pump</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=agriculture+water+pump" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">
                  <span>Buy</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> A ₹60 perforated Pani Pipe cuts 6 to 8 pumping hours per acre, putting ₹1,500+ back into your pocket every single season.
          </div>
        </div>

        {/* Stage 7 */}
        <div id="rice-stage-7" className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-emerald-300">Stage 7: Mechanized Harvesting, Moisture Control & Hermetic Storage</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/30">⚖️ Safe Grain Moisture: 12% to 14% Max</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">📈 Grain Quality: 0% Storage Decay / Weevils</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">Proper post-harvest handling protects your grain from shattering, fungal mold, and storage pests.</p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/90 space-y-2">
            <li><strong>Harvest Window:</strong> Harvest when 80% to 85% of panicles turn golden straw-color and grain moisture is at 20–22%.</li>
            <li><strong>Modern Method – Track Combine Harvester:</strong> A single machine cuts stalks, threshes grain, separates straw, and cleans paddy in one pass within 1 hour per acre.</li>
            <li><strong>Moisture Curing:</strong> Sun-dry clean paddy on tarpaulin sheets or use batch dryers until grain moisture reaches <strong>12% to 14%</strong>.</li>
            <li><strong>Modern Storage – Hermetic Bags (PICS Bags):</strong> Store dried grains in multi-layer airtight hermetic bags. These bags cut off oxygen to insects and fungal spores, preserving grain quality and germination for over a year without synthetic chemical pesticides.</li>
          </ul>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
            <span className="text-xs font-bold text-emerald-300 block">🛠 Equipment Required:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0 text-center sm:text-left">
                  <img src="/combine-harvester.png" alt="Combine Harvester" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Combine Harvester</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=paddy+combine+harvester" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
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
                  <img src="/pics-bag.png" alt="PICS Hermetic Storage Bag" className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] object-cover rounded-xl border border-white/10 bg-white/5 shrink-0" referrerPolicy="no-referrer" />
                  <span className="text-sm sm:text-base font-semibold text-white">Hermetic PICS Bags</span>
                </div>
                <a href="https://dir.indiamart.com/search.mp?ss=pics+bags" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0">Buy</a>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20 text-xs text-emerald-300">
            💡 <strong>Farmer's Profit Tip:</strong> PICS hermetic bags eliminate storage grain loss (typically 5–10% of harvest value), allowing you to hold stock and sell when market prices peak.
          </div>
        </div>
      </motion.section>

      {/* Section 3: Comparison */}
      <motion.section id="rice-comparison" variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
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
                <td className="p-3.5 text-white/80">3–4 wet puddling passes with tractor rotavators</td>
                <td className="p-3.5 text-white font-medium">1 dry deep plow + Precision <strong>Laser Land Leveling</strong></td>
                <td className="p-3.5 text-emerald-300">Saves <strong>₹1,200–₹1,800/acre</strong> in diesel and stops water percolation.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Sowing & Planting</td>
                <td className="p-3.5 text-white/80">Manual flooding, hand uprooting, and manual line transplanting</td>
                <td className="p-3.5 text-white font-medium"><strong>Direct Seeded Rice (DSR)</strong> with zero-till drill OR <strong>Mechanical Transplanter</strong></td>
                <td className="p-3.5 text-emerald-300">Cuts planting labor costs by <strong>₹3,000–₹4,000/acre</strong>; saves 7–10 days turnaround.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Water Usage</td>
                <td className="p-3.5 text-white/80">Continuous deep flooding (5–10 cm water depth throughout)</td>
                <td className="p-3.5 text-white font-medium"><strong>Alternate Wetting & Drying (AWD)</strong> using perforated <em>Pani Pipes</em></td>
                <td className="p-3.5 text-emerald-300">Cuts tubewell pumping electricity/diesel costs by <strong>25–30%</strong> with zero yield penalty.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Fertilizer Application</td>
                <td className="p-3.5 text-white/80">Fixed calendar-based urea broadcasting (often excessive)</td>
                <td className="p-3.5 text-white font-medium"><strong>Leaf Color Chart (LCC)</strong> + Customized Basal NPK split</td>
                <td className="p-3.5 text-emerald-300">Reduces urea purchases by <strong>20–25%</strong>, prevents crop lodging, and lowers pest attacks.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Weed Management</td>
                <td className="p-3.5 text-white/80">Manual hand-weeding requiring 10–12 laborers per acre</td>
                <td className="p-3.5 text-white font-medium">Pre-emergence chemical blanket + mechanical <strong>Cono-Weeding</strong></td>
                <td className="p-3.5 text-emerald-300">Saves <strong>₹1,500–₹2,000/acre</strong> while incorporating weeds into soil as green manure.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Pest & Disease Control</td>
                <td className="p-3.5 text-white/80">High-volume manual backpack sprayers; late calendar spraying</td>
                <td className="p-3.5 text-white font-medium"><strong>Drone spraying</strong> / High-pressure sprayers + Pheromone traps</td>
                <td className="p-3.5 text-emerald-300">Reduces chemical wastage by <strong>25%</strong>, saves <strong>90% water</strong>, and speeds up coverage.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Harvesting & Threshing</td>
                <td className="p-3.5 text-white/80">Manual sickle cutting followed by stationary thresher</td>
                <td className="p-3.5 text-white font-medium">Track <strong>Combine Harvester with Straw Management System (SMS)</strong></td>
                <td className="p-3.5 text-emerald-300">Completes cutting and cleaning in <strong>1 hour/acre</strong>, reducing grain losses by <strong>5–8%</strong>.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Post-Harvest Storage</td>
                <td className="p-3.5 text-white/80">Traditional jute bags prone to dampness, weevils, and rodents</td>
                <td className="p-3.5 text-white font-medium">Multi-layer <strong>Hermetic Storage Bags (PICS bags)</strong></td>
                <td className="p-3.5 text-emerald-300">Eliminates <strong>5–10% storage weight loss</strong> and prevents aflatoxin mold without chemicals.</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Net Financial Outcome</td>
                <td className="p-3.5 text-white/80">High input expenses with average yield (20–22 quintals/acre)</td>
                <td className="p-3.5 text-white font-bold"><strong>Lower production costs with superior yield (26–30 quintals/acre)</strong></td>
                <td className="p-3.5 text-emerald-400 font-bold"><strong>Increases net profit by ₹12,000 – ₹16,000+ per acre per season.</strong></td>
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
              <p className="text-white/70">Cost/Acre: ~₹18,500 | Yield: 22 Qtl</p>
              <strong className="text-white block mt-1">Net: ~₹25,500 / acre</strong>
            </div>
            <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
              <span className="font-bold text-emerald-300 block">Modern Precision Method</span>
              <p className="text-white/80">Cost/Acre: ~₹12,200 | Yield: 27 Qtl</p>
              <strong className="text-emerald-300 block mt-1">Net: ~₹41,800 / acre</strong>
            </div>
            <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-400/40 text-emerald-300">
              <span className="font-bold block">Net Farmer Gain</span>
              <p className="text-white/80">Lower input expenses + higher yield</p>
              <strong className="text-emerald-400 text-base block mt-1">+₹16,300 per acre</strong>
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
            Inspect fields once a week to spot pests and diseases early before they cause economic crop loss.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm text-white border-collapse">
            <thead>
              <tr className="bg-white/10 text-emerald-300 font-bold border-b border-white/15">
                <th className="p-3.5">Pest or Disease</th>
                <th className="p-3.5">What It Looks Like</th>
                <th className="p-3.5">Chemical Treatment</th>
                <th className="p-3.5">Organic / Low-Cost Remedy</th>
                <th className="p-3.5">Required Equipment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Stem Borer</td>
                <td className="p-3.5 text-white/80">Dead central shoots (&quot;dead heart&quot;) or white empty grain heads</td>
                <td className="p-3.5 text-emerald-300">Spray Chlorantraniliprole 18.5% SC (60 ml/acre)</td>
                <td className="p-3.5 text-white/80">Put 8–10 pheromone traps per hectare; release <em>Trichogramma</em> cards</td>
                <td className="p-3.5 text-white/70">Pheromone traps, Battery sprayer</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Brown Planthopper (BPH)</td>
                <td className="p-3.5 text-white/80">Yellowing circular drying patches (&quot;hopper burn&quot;)</td>
                <td className="p-3.5 text-emerald-300">Spray Pymetrozine 50% WDG (120 g/acre) directly at plant bases</td>
                <td className="p-3.5 text-white/80">Drain standing water for 3–4 days; spray 5% Neem Seed Kernel Extract (NSKE)</td>
                <td className="p-3.5 text-white/70">Power sprayer with downward nozzle</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Rice Blast Disease</td>
                <td className="p-3.5 text-white/80">Spindle/diamond spots with gray centers on leaves or black neck nodes</td>
                <td className="p-3.5 text-emerald-300">Spray Tricyclazole 75% WP (120 g/acre)</td>
                <td className="p-3.5 text-white/80">Spray <em>Pseudomonas fluorescens</em> (5 g/L water); avoid extra urea</td>
                <td className="p-3.5 text-white/70">Battery knapsack sprayer</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Bacterial Leaf Blight</td>
                <td className="p-3.5 text-white/80">Yellow-white wavy drying along leaf edges with milky beads</td>
                <td className="p-3.5 text-emerald-300">Spray Streptocycline (1 g) + Copper Oxychloride (25 g) in 10 L water</td>
                <td className="p-3.5 text-white/80">Spray 20% fresh cow-dung extract; keep proper field drainage</td>
                <td className="p-3.5 text-white/70">Knapsack sprayer with flat-fan nozzle</td>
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
            Practical field actions to protect your paddy during extreme weather events.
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
                <td className="p-3.5 font-bold">Severe Heat Wave (&gt;35°C at flowering)</td>
                <td className="p-3.5 text-white/80">Pollen dries out, leading to empty, chaffy grains</td>
                <td className="p-3.5 text-white/90">Keep 5 cm standing water during daytime to cool the soil; spray 1% Potassium Nitrate on leaves</td>
                <td className="p-3.5 text-emerald-300">Water pump, Knapsack sprayer</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Dry Spell / Mid-Season Drought</td>
                <td className="p-3.5 text-white/80">Soil cracks, damaging roots and stopping tillers</td>
                <td className="p-3.5 text-white/90">Apply a foliar spray of 1% Muriate of Potash (MOP) to reduce water loss; prioritize water during flowering</td>
                <td className="p-3.5 text-emerald-300">Sprayer, PVC Pani Pipe</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Heavy Rain at Harvest</td>
                <td className="p-3.5 text-white/80">Plants fall over (lodging) and wet grains sprout in fields</td>
                <td className="p-3.5 text-white/90">Open field bunds immediately to drain water; use rubber-track harvesters; spray 1–2% salt solution on wet heaps</td>
                <td className="p-3.5 text-emerald-300">Drainage spades, Track harvester</td>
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
                <td className="p-3.5 text-white/80">Power Tiller, wooden leveling plank, hand spade</td>
                <td className="p-3.5 text-emerald-300 font-medium">50+ HP 4WD Tractor, Rotavator, Laser Land Leveler</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Planting & Sowing</td>
                <td className="p-3.5 text-white/80">Raised nursery beds, manual line ropes, drum seeder</td>
                <td className="p-3.5 text-emerald-300 font-medium">6- or 8-row Ride-On Transplanter, Zero-Till DSR Drill</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Weeding & Crop Care</td>
                <td className="p-3.5 text-white/80">Manual push cono-weeder, 16L knapsack sprayer</td>
                <td className="p-3.5 text-emerald-300 font-medium">High-clearance tractor sprayer, Agricultural Drone Sprayer</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3.5 font-bold">Harvest & Storage</td>
                <td className="p-3.5 text-white/80">Serrated sickles, stationary thresher, PICS bags</td>
                <td className="p-3.5 text-emerald-300 font-medium">Track Combine Harvester, Mechanical grain dryer, Steel silos</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Section 7: Dos & Don'ts Checklist */}
      <motion.section id="rice-dos-donts" variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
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
            <h4 className="font-bold text-white">Applying Urea during flowering</h4>
            <p className="text-white/80">Creates soft, lush foliage that attracts stem borers, triggers blast, and makes plants fall over.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Finish all Urea by Panicle Initiation (Day 45–50)</h4>
            <p className="text-white/80">Apply only Potassium (Potash) during later stages to strengthen stems and fill grain heads.</p>
          </div>

          {/* Card 2 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Planting seedlings deeper than 3 cm</h4>
            <p className="text-white/80">Puts growing shoots into cold, oxygen-poor mud, reducing primary tillers by up to 50%.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Transplant shallow at 2 to 3 cm depth</h4>
            <p className="text-white/80">Ensures warm soil contact and rapid oxygen absorption for fast root establishment.</p>
          </div>

          {/* Card 3 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Keeping fields deeply flooded all season</h4>
            <p className="text-white/80">Rots root crowns, creates toxic hydrogen sulfide gases in soil, and wastes pumping electricity/diesel.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Adopt Alternate Wetting & Drying (AWD)</h4>
            <p className="text-white/80">Keep shallow water early, then allow water to sink 15 cm before re-flooding to aerate roots.</p>
          </div>

          {/* Card 4 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Draining field water too late before harvest</h4>
            <p className="text-white/80">Grains sprout on the plant and heavy mechanical combine harvesters get bogged down in mud.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Drain water 10 to 12 days before harvest</h4>
            <p className="text-white/80">Allows grains to dehydrate evenly and firms the soil to bear machinery weight.</p>
          </div>

          {/* Card 5 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Bagging paddy with over 14% moisture</h4>
            <p className="text-white/80">Causes internal heating, aflatoxin mold growth, and high kernel breakage during rice milling.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Sun-dry grains down to 12% to 14% moisture</h4>
            <p className="text-white/80">Verify with a pocket digital moisture meter before packing into airtight hermetic bags.</p>
          </div>

          {/* Card 6 */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[11px]">❌ DON'T</span>
            <h4 className="font-bold text-white">Spraying BPH pesticides over top leaves</h4>
            <p className="text-white/80">Chemicals land on top flag leaves while Brown Planthoppers feed down at water-line stems.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/30 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">✅ DO</span>
            <h4 className="font-bold text-white">Part crop rows and direct spray at stem bases</h4>
            <p className="text-white/80">Drop standing water and aim downward so active ingredients reach the pest colony directly.</p>
          </div>
        </div>
      </motion.section>

      {/* Section 8: Video Guide */}
      <motion.section variants={fadeInUp} className="bg-[#0B1F18]/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Play className="w-6 h-6 text-emerald-400" />
            <span>Video Guide: Complete Rice Cultivation Process</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70">
            Watch this documentary video showing seed selection, field puddling, mechanical transplanting, and final harvesting in action.
          </p>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
          <iframe 
            src="https://www.youtube.com/embed/qvwJpwBL-yg" 
            title="Rice Farming Complete Guide Video" 
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          />
        </div>
      </motion.section>
    </motion.div>
  );
};
