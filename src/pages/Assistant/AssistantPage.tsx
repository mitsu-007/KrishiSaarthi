import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  User,
  SendHorizontal,
  Sparkles,
  MapPin,
  Maximize2,
  AlertTriangle,
  Sprout,
  Calendar,
  CheckCircle2,
  Circle,
  Coins,
  Sun,
  Droplets,
  Layers,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  MessageSquare,
  Compass,
  Lightbulb
} from 'lucide-react';
import { useRecommendationContext } from '../../context/RecommendationContext';
import { Button } from '../../components/Button/Button';
import { sendAssistantMessage, ChatMessage, FarmContext } from '../../services/assistantService';

interface Task {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  category: string;
}

export const AssistantPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { results, formData } = useRecommendationContext();

  // Location state passed when coming from CropCard or CropDetailsPage
  const passedState = (location.state as {
    selectedCrop?: string;
    cropData?: any;
    formData?: any;
  }) || {};

  // Available crop list from recommendations
  const recommendedCrops = results?.recommendations || [];

  // Determine active crop
  const [selectedCrop, setSelectedCrop] = useState<string>(() => {
    if (passedState.selectedCrop) return passedState.selectedCrop;
    if (recommendedCrops.length > 0) return recommendedCrops[0].crop;
    return '';
  });

  // Check if we have active farmer/recommendation context
  const hasContext = Boolean(
    selectedCrop ||
    formData.state ||
    formData.district ||
    formData.farmSize ||
    recommendedCrops.length > 0
  );

  // Active crop detail if matched
  const currentCropDetail = recommendedCrops.find(
    (c) => c.crop.toLowerCase() === selectedCrop.toLowerCase()
  ) || (passedState.cropData as any) || (recommendedCrops[0] || null);

  // Normalizing context for chat
  const farmContext: FarmContext = {
    cropName: selectedCrop || (currentCropDetail ? currentCropDetail.crop : 'General Farming'),
    state: formData.state || passedState.formData?.state || '',
    district: formData.district || passedState.formData?.district || '',
    village: formData.village || passedState.formData?.village || '',
    farmSize: formData.farmSize || passedState.formData?.farmSize || '',
    unit: formData.unit || passedState.formData?.unit || 'acre',
    budget: formData.budget || passedState.formData?.budget || '',
    season: formData.season || passedState.formData?.season || 'Kharif'
  };

  // Location string construction (without inventing fake data)
  const locationDisplay = [
    farmContext.village ? `Village: ${farmContext.village}` : null,
    farmContext.district ? `Dist: ${farmContext.district}` : null,
    farmContext.state ? farmContext.state : null
  ].filter(Boolean).join(', ') || 'Location Not Specified';

  const farmSizeDisplay = farmContext.farmSize
    ? `${farmContext.farmSize} ${farmContext.unit || 'acre'}(s)`
    : 'Not Specified';

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 't1',
      title: 'Soak seeds in 20% salt solution for density grading & treat with Carbendazim',
      priority: 'High',
      completed: true,
      category: 'Seed Prep'
    },
    {
      id: 't2',
      title: 'Apply basal dose of NPK (50kg Urea, 75kg DAP per acre) during field prep',
      priority: 'High',
      completed: false,
      category: 'Nutrient'
    },
    {
      id: 't3',
      title: 'Perform laser land leveling & check field drainage bunds',
      priority: 'Medium',
      completed: false,
      category: 'Land Prep'
    },
    {
      id: 't4',
      title: 'Inspect nursery bed moisture level before evening',
      priority: 'High',
      completed: false,
      category: 'Irrigation'
    }
  ]);

  const completedTasksCount = tasks.filter((t) => t.completed).length;

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'user',
      text: 'I irrigated the field today',
      timestamp: '10:14 AM'
    },
    {
      id: 'm2',
      sender: 'assistant',
      text: "Got it, I've logged that irrigation activity for today. Soil moisture levels are now optimal for your current crop stage. Check again in 3 days.",
      timestamp: '10:14 AM'
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsTyping(true);

    try {
      const responseText = await sendAssistantMessage(query, messages, farmContext);
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: 'I could not process that query. Please try asking about irrigation, fertilizers, or pest management.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    'What should I do today?',
    'I irrigated the field today',
    'What fertilizers do I need now?',
    'How to prevent pest attacks?'
  ];

  return (
    <div className="min-h-screen bg-[#071510] text-white pt-24 sm:pt-28 pb-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Top Banner Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 sm:p-6 bg-[#0B1F18]/80 backdrop-blur-md rounded-2xl border border-white/15 shadow-xl relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-1 relative z-10">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>KrishiSaarthi Assistant</span>
              </span>
              <span className="text-xs text-white/50 font-medium">| AI Agronomist Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {hasContext ? 'My Farm Dashboard & Assistant' : 'Agricultural Assistant & Advisory'}
            </h1>
          </div>

          {/* Context Selector or Prompt */}
          <div className="flex items-center gap-3 relative z-10">
            {recommendedCrops.length > 1 && (
              <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
                <span className="text-xs text-white/60 font-semibold px-2 hidden sm:inline">Switch Crop:</span>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="bg-[#0B1F18] text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-500/30 focus:outline-none cursor-pointer"
                >
                  {recommendedCrops.map((c) => (
                    <option key={c.crop} value={c.crop}>
                      {c.crop} (Rank #{c.rank})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/recommendation')}
              className="!text-xs font-bold !py-2"
              leftIcon={<Compass className="w-3.5 h-3.5 text-emerald-400" />}
            >
              Recommendations
            </Button>
          </div>
        </div>

        {/* Main Grid: Left = Farm Dashboard & Tasks, Right = Ask Assistant Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Farm Dashboard & Metrics & Tasks */}
          <div className="lg:col-span-6 space-y-6">
            {/* Header / Farm Overview Card */}
            <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 p-5 space-y-4 shadow-lg relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h2 className="text-lg font-bold text-white leading-tight">My Farm</h2>
                  <span className="text-[11px] text-emerald-300 font-medium">Overview & Status</span>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                  Live Status
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Location */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50 block font-medium">Location</span>
                    <span className="font-bold text-white text-sm block truncate">
                      {locationDisplay}
                    </span>
                  </div>
                </div>

                {/* Farm Size */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-start gap-2.5">
                  <Maximize2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50 block font-medium">Farm Size</span>
                    <span className="font-bold text-white text-sm block truncate">
                      {farmSizeDisplay}
                    </span>
                  </div>
                </div>
              </div>

              {/* Alert Indicator */}
              <div className="p-3 bg-amber-500/15 border border-amber-400/30 rounded-xl flex items-center gap-3 text-xs text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-semibold leading-tight">
                  <strong>1 Active Alert:</strong> Weather optimal for field activities. Keep drainage ready in case of evening rain.
                </span>
              </div>
            </div>

            {/* Current Crop Card */}
            <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 p-5 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4" />
                  Current Crop & Growth Stage
                </span>
                <span className="text-xs text-white/60 font-semibold">
                  Season: <strong className="text-emerald-300">{farmContext.season}</strong>
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-black text-white flex items-center gap-2">
                    {farmContext.cropName || 'Select a Crop'}
                  </h3>
                  <p className="text-xs text-emerald-300 font-medium mt-1">
                    Stage 2: Precision Land Preparation & Nursery Management
                  </p>
                </div>

                {currentCropDetail?.finalScore && (
                  <div className="px-3.5 py-1.5 bg-emerald-500/20 rounded-xl border border-emerald-400/30 text-right">
                    <span className="text-[10px] text-white/60 block font-medium">Suitability Score</span>
                    <span className="text-sm font-black text-emerald-300">
                      {currentCropDetail.finalScore.toFixed(2)} / 10
                    </span>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60 font-medium">Crop Cycle Progress</span>
                  <span className="text-emerald-400 font-bold">28% (Stage 2 of 7)</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full w-[28%] transition-all duration-500" />
                </div>
              </div>
            </div>

            {/* Farm Metrics Card */}
            <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 p-5 space-y-3 shadow-lg">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" />
                Farm Metrics & Resources
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {/* Soil */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1">
                  <span className="text-white/50 block font-medium flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    Soil Profile
                  </span>
                  <span className="font-bold text-white text-sm block">Clay Loam</span>
                  <span className="text-[10px] text-emerald-300 block">pH 6.8 (Optimal)</span>
                </div>

                {/* Weather */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1">
                  <span className="text-white/50 block font-medium flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    Weather
                  </span>
                  <span className="font-bold text-white text-sm block">28°C Sunny</span>
                  <span className="text-[10px] text-teal-300 block">Humidity 65%</span>
                </div>

                {/* Budget Left */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1">
                  <span className="text-white/50 block font-medium flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-emerald-400" />
                    Budget Left
                  </span>
                  <span className="font-bold text-emerald-300 text-sm block">
                    {currentCropDetail?.budgetDetails?.remaining
                      ? `₹${currentCropDetail.budgetDetails.remaining.toLocaleString('en-IN')}`
                      : farmContext.budget
                      ? `₹${Number(farmContext.budget).toLocaleString('en-IN')}`
                      : '₹45,000'}
                  </span>
                  <span className="text-[10px] text-white/50 block">
                    of {currentCropDetail?.budgetDetails?.available
                      ? `₹${currentCropDetail.budgetDetails.available.toLocaleString('en-IN')}`
                      : farmContext.budget
                      ? `₹${Number(farmContext.budget).toLocaleString('en-IN')}`
                      : '₹60,000'} total
                  </span>
                </div>
              </div>
            </div>

            {/* Today's Tasks Checklist */}
            <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 p-5 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white">Today's Tasks</h3>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300 font-bold border border-white/15">
                  {completedTasksCount} of {tasks.length} Done
                </span>
              </div>

              <div className="space-y-2.5">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      task.completed
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-white/50'
                        : 'bg-white/5 border-white/10 hover:border-emerald-400/40 text-white'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <button className="mt-0.5 text-emerald-400 shrink-0 focus:outline-none">
                        {task.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-500/20" />
                        ) : (
                          <Circle className="w-4 h-4 text-white/40" />
                        )}
                      </button>
                      <span className={`text-xs font-medium leading-relaxed ${task.completed ? 'line-through text-white/50' : 'text-white/90'}`}>
                        {task.title}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 border ${
                        task.priority === 'High'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-400/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Ask the Assistant Chat Box */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#0B1F18]/80 backdrop-blur-md rounded-2xl border border-white/15 shadow-2xl flex flex-col h-[640px] sm:h-[680px] relative overflow-hidden">
              {/* Chat Header */}
              <div className="p-4 sm:p-5 bg-white/5 border-b border-white/10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#0A9F6E] flex items-center justify-center text-white shadow-md shadow-emerald-950/40 border border-emerald-400/30">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                      <span>Ask the Assistant</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </h3>
                    <p className="text-[11px] text-emerald-300 font-medium">
                      KrishiSaarthi AI • Farming & Crop Advisory
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-white/60">
                  <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hidden sm:inline-block">
                    Crop: <strong className="text-white">{farmContext.cropName}</strong>
                  </span>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 text-xs sm:text-sm">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'assistant' && (
                      <div className="w-7 h-7 rounded-xl bg-emerald-600/80 border border-emerald-400/30 text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3.5 sm:p-4 space-y-1.5 shadow-md ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-tr-xs border border-emerald-400/30'
                          : 'bg-white/10 backdrop-blur-md text-white/95 rounded-tl-xs border border-white/15'
                      }`}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed font-normal">
                        {msg.text}
                      </p>
                      <span
                        className={`text-[9px] block text-right font-medium ${
                          msg.sender === 'user' ? 'text-emerald-200' : 'text-white/40'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>

                    {msg.sender === 'user' && (
                      <div className="w-7 h-7 rounded-xl bg-white/20 border border-white/20 text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-2.5 text-white/60 text-xs py-1">
                    <div className="w-7 h-7 rounded-xl bg-emerald-600/80 border border-emerald-400/30 text-white flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-3 bg-white/10 rounded-2xl border border-white/10 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}

                <div ref={chatBottomRef} />
              </div>

              {/* Quick Prompts */}
              <div className="p-3 bg-white/5 border-t border-white/10 shrink-0">
                <span className="text-[10px] font-bold text-white/50 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                  <Lightbulb className="w-3 h-3 text-amber-300" />
                  Quick Questions
                </span>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] text-emerald-300 hover:text-white whitespace-nowrap transition-colors cursor-pointer shrink-0"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="p-3.5 sm:p-4 bg-[#0A1914] border-t border-white/10 shrink-0">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder="Ask about your crop, irrigation, tasks, or weather..."
                    className="flex-1 bg-white/10 border border-white/15 focus:border-emerald-400 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none transition-colors"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={!inputQuery.trim() || isTyping}
                    className="!py-2.5 !px-4 !rounded-xl"
                  >
                    <SendHorizontal className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
