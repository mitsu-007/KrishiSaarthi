import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { usePreviousPathname } from '../../context/NavigationContext';
import { useRecommendationContext } from '../../context/RecommendationContext';
import { Modal } from '../../components/Modal/Modal';
import { LoginPromptModal } from '../../components/Modal/LoginPromptModal';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Form/Input';
import { Select } from '../../components/Form/Select';
import { CropCard } from '../../components/CropCard/CropCard';
import { LoadingState } from '../../components/Loading/LoadingState';
import { ErrorState } from '../../components/Error/ErrorState';

import { RecommendationInput, RecommendationResponse, Season } from '../../types';
import { INDIAN_STATES } from '../../data/indianStates';
import { getDistrictsByState } from '../../data/districts';
import { validateRecommendationForm, RecommendationFormErrors } from '../../utils/validation';
import { getRecommendation, getSafeErrorMessage } from '../../services/recommendationApi';
import { VillageAutocomplete } from '../../components/Form/VillageAutocomplete';

import { Sprout, MapPin, Layers, Sun, RefreshCw, CheckCircle, Info, AlertTriangle, Wallet } from 'lucide-react';

export const RecommendationPage: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const previousPathname = usePreviousPathname();
  const { 
    results: savedResults, 
    formData: savedFormData, 
    setRecommendationData, 
    clearRecommendationData 
  } = useRecommendationContext();

  const isReturningFromCropDetails = Boolean(
    previousPathname?.startsWith('/crop-details') && !(location.state as { fromNavbar?: boolean })?.fromNavbar
  );

  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Restore saved results synchronously if returning from Crop Details
  const [results, setResults] = useState<RecommendationResponse | null>(() => {
    return isReturningFromCropDetails ? savedResults : null;
  });

  // Restore form state synchronously if returning from Crop Details
  const [farmSize, setFarmSize] = useState<string>(() => {
    return isReturningFromCropDetails ? savedFormData.farmSize : '';
  });
  const [unit, setUnit] = useState<string>(() => {
    return isReturningFromCropDetails ? savedFormData.unit : 'acre';
  });
  const [state, setState] = useState<string>(() => {
    return isReturningFromCropDetails ? savedFormData.state : '';
  });
  const [district, setDistrict] = useState<string>(() => {
    return isReturningFromCropDetails ? savedFormData.district : '';
  });
  const [village, setVillage] = useState<string>(() => {
    return isReturningFromCropDetails ? savedFormData.village : '';
  });
  const [budget, setBudget] = useState<string>(() => {
    return isReturningFromCropDetails ? savedFormData.budget : '';
  });
  const [season, setSeason] = useState<Season>(() => {
    return isReturningFromCropDetails ? savedFormData.season : 'Rabi';
  });

  // Clear or restore context state when location / entry route changes
  useEffect(() => {
    if (isReturningFromCropDetails) {
      if (savedResults) {
        setResults(savedResults);
        setFarmSize(savedFormData.farmSize || '');
        setUnit(savedFormData.unit || 'acre');
        setState(savedFormData.state || '');
        setDistrict(savedFormData.district || '');
        setVillage(savedFormData.village || '');
        setBudget(savedFormData.budget || '');
        setSeason(savedFormData.season || 'Rabi');
      }
    } else {
      clearRecommendationData();
      setResults(null);
      setFarmSize('');
      setUnit('acre');
      setState('');
      setDistrict('');
      setVillage('');
      setBudget('');
      setSeason('Rabi');
    }
  }, [isReturningFromCropDetails]);

  const handleStartRecommendationClick = () => {
    if (isLoggedIn) {
      setIsModalOpen(true);
    } else {
      setShowLoginPrompt(true);
    }
  };

  // Inline Validation Errors
  const [errors, setErrors] = useState<RecommendationFormErrors>({});

  // State Options with default "Not selected"
  const stateOptions = [
    { value: '', label: 'Not selected' },
    ...INDIAN_STATES.map((s) => ({ value: s, label: s }))
  ];

  // District options dynamically calculated from selected State with default "Not selected"
  const districtList = getDistrictsByState(state);
  const districtOptions = [
    { value: '', label: 'Not selected' },
    ...districtList.map((d) => ({ value: d, label: d }))
  ];

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setState(newState);
    setDistrict(''); // Reset dependent district to "Not selected"
    setVillage(''); // Reset village
    setErrors((prev) => ({ ...prev, state: undefined, district: undefined, village: undefined }));
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newDistrict = e.target.value;
    setDistrict(newDistrict);
    setVillage(''); // Reset village when district changes
    setErrors((prev) => ({ ...prev, district: undefined, village: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLoading) return;

    const formData = {
      farmSize,
      unit,
      state,
      district,
      village,
      budget,
      season
    };

    const validation = validateRecommendationForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsModalOpen(false);
    setIsLoading(true);
    setErrorMessage(null);
    setResults(null);

    const effectiveVillage = village.trim() || 'Village 1';

    try {
      const res = await getRecommendation({
        farmSize,
        unit,
        state,
        district,
        village: effectiveVillage,
        budget,
        season
      });
      setResults(res);
      setRecommendationData(res, {
        farmSize,
        unit,
        state,
        district,
        village,
        budget,
        season
      });
    } catch (err: unknown) {
      const formattedError = getSafeErrorMessage(err);
      setErrorMessage(formattedError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071510] text-white pb-20">
      {/* PAGE HEADER */}
      <section className="bg-gradient-to-b from-[#0B2E21] via-[#07241A] to-[#071510] text-white pt-28 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold border border-white/15 backdrop-blur-md">
            <Sprout className="w-4 h-4 text-emerald-400" />
            <span>Kisan Recommendation Engine</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Find the Right Crop for Your Farm
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto font-normal">
            Enter your farm area, location, budget, and growing season to generate data-driven crop recommendations.
          </p>

          <div className="pt-3">
            <Button
              variant="primary"
              size="lg"
              id="btn-start-recommendation"
              onClick={handleStartRecommendationClick}
              className="bg-[#0A9F6E] text-white hover:bg-[#088b60] shadow-xl font-extrabold"
              leftIcon={<Sprout className="w-5 h-5" />}
            >
              {results ? 'Modify Farm Details' : 'Start Recommendation'}
            </Button>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* LOADING STATE */}
        {isLoading && (
          <div className="max-w-2xl mx-auto my-8">
            <LoadingState 
              message="Analyzing your farm details..." 
              submessage="Fetching real-time market scores and budget feasibility from the KrishiSaarthi backend..." 
            />
          </div>
        )}

        {/* ERROR STATE */}
        {errorMessage && !isLoading && (
          <div className="max-w-xl mx-auto my-8">
            <ErrorState
              title="Recommendation Request Failed"
              message={errorMessage}
              onRetry={handleStartRecommendationClick}
            />
          </div>
        )}

        {/* EMPTY INITIAL STATE (Before search) */}
        {!results && !isLoading && !errorMessage && (
          <div className="max-w-2xl mx-auto my-12 text-center p-8 sm:p-12 bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl border border-white/15 shadow-2xl space-y-6 text-white">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-400/30">
              <Sprout className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">
                Ready to find suitable crops?
              </h3>
              <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                Click the <strong className="text-emerald-400">&quot;Start Recommendation&quot;</strong> button above to specify your land area, location, available budget, and season.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-left pt-4 border-t border-white/10 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-white block mb-1">1. Farm Area</span>
                <span className="text-white/60">In Acre or Hectare</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-white block mb-1">2. Location</span>
                <span className="text-white/60">State, District, Village</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-white block mb-1">3. Budget</span>
                <span className="text-white/60">Cultivation capacity (₹)</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-white block mb-1">4. Season</span>
                <span className="text-white/60">Kharif, Rabi, or Zaid</span>
              </div>
            </div>
          </div>
        )}

        {/* RESULTS STATE */}
        {results && !isLoading && (
          <div className="space-y-8 animate-fade-in">
            {/* Criteria Summary Banner */}
            <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl p-6 border border-white/15 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-white">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-emerald-300 font-bold uppercase tracking-wider">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Recommendation Results Generated</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl font-black text-white flex flex-wrap items-center gap-2">
                  <span>Your Recommended Crops</span>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 font-bold px-3 py-1 rounded-full border border-emerald-400/30">
                    {results.input?.season || season} Season
                  </span>
                </h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/70 pt-1">
                  <span>
                    <strong className="text-white">Land Area:</strong> {results.input?.farmSize} {results.input?.unit}
                  </span>
                  <span className="text-white/30">•</span>
                  <span>
                    <strong className="text-white">Location:</strong> {[results.input?.village, results.input?.district, results.input?.state].filter(Boolean).join(', ')}
                  </span>
                  <span className="text-white/30">•</span>
                  <span>
                    <strong className="text-white">Budget:</strong> ₹{results.budget?.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                id="btn-modify-inputs"
                onClick={handleStartRecommendationClick}
                leftIcon={<RefreshCw className="w-4 h-4" />}
                className="shrink-0 self-start lg:self-center"
              >
                Modify Inputs
              </Button>
            </div>

            {/* Recommendations Grid */}
            {results.recommendations && results.recommendations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.recommendations.map((crop, index) => (
                  <motion.div
                    key={crop.rank}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >
                    <CropCard crop={crop} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 text-white/80 animate-fade-in">
                <p className="font-semibold text-white">No crop recommendations returned for this combination.</p>
                <p className="text-xs mt-1 text-white/60">Please try modifying your land size, season, or budget criteria.</p>
              </div>
            )}

            {/* SKIPPED CROPS SECTION */}
            {results.skippedCrops && results.skippedCrops.length > 0 && (
              <div className="bg-amber-950/25 backdrop-blur-md rounded-2xl p-6 border border-amber-500/30 space-y-4 text-white">
                <div className="flex items-center gap-2 text-amber-200">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-base font-bold text-amber-200">Crops not included</h3>
                    <p className="text-xs text-white/70">
                      The following crops could not be evaluated for recommendation under the selected parameters:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                  {results.skippedCrops.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white/5 p-4 rounded-xl border border-amber-400/20 shadow-2xs space-y-1.5"
                    >
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        <span>{item.crop}</span>
                      </h4>
                      <p className="text-xs text-white/70 leading-relaxed">
                        <strong className="text-amber-300">Reason:</strong> {item.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOUR-SECTION RECOMMENDATION POPUP MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Farm Details & Crop Recommendation"
        subtitle="Fill in the details to generate suitable crop suggestions"
        maxWidth="2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* SECTION 1 — AREA */}
          <div className="space-y-3 pb-6 border-b border-white/12">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 font-black text-sm flex items-center justify-center border border-emerald-400/30">
                1
              </div>
              <div>
                <h3 className="text-base font-bold text-white">1. Your Farm Area</h3>
                <p className="text-xs text-white/60">How much land do you have for cultivation?</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="sm:col-span-2">
                <Input
                  label="Farm Size"
                  type="number"
                  step="0.1"
                  min="0.1"
                  placeholder="e.g. 1.5"
                  value={farmSize}
                  onChange={(e) => {
                    setFarmSize(e.target.value);
                    if (errors.farmSize || errors.area) {
                      setErrors((prev) => ({ ...prev, farmSize: undefined, area: undefined }));
                    }
                  }}
                  error={errors.farmSize || errors.area}
                />
              </div>

              <div>
                <Select
                  label="Unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  options={[
                    { value: 'acre', label: 'Acre' },
                    { value: 'hectare', label: 'Hectare' }
                  ]}
                />
              </div>
            </div>
          </div>

          {/* SECTION 2 — LOCATION */}
          <div className="space-y-4 pb-6 border-b border-white/12">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 font-black text-sm flex items-center justify-center border border-emerald-400/30">
                2
              </div>
              <div>
                <h3 className="text-base font-bold text-white">2. Your Farm Location</h3>
                <p className="text-xs text-white/60">Select your state and district for location-aware suggestions</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* State Dropdown - All 28 Indian States with "Not selected" */}
              <Select
                label="State"
                value={state}
                onChange={handleStateChange}
                options={stateOptions}
                error={errors.state}
                id="select-state"
              />

              {/* District Dropdown - Dependent on selected state with "Not selected" */}
              <Select
                label="District"
                value={district}
                onChange={handleDistrictChange}
                disabled={!state}
                options={districtOptions}
                error={errors.district}
                helperText={!state ? 'Select a state first' : ''}
                id="select-district"
              />

              {/* Village Autocomplete & Free Text */}
              <div className="sm:col-span-2">
                <VillageAutocomplete
                  id="input-village"
                  label="Village (Optional)"
                  placeholder="Enter village name (Optional)"
                  value={village}
                  onChange={(val) => {
                    setVillage(val);
                    if (errors.village) setErrors((prev) => ({ ...prev, village: undefined }));
                  }}
                  state={state}
                  district={district}
                  error={errors.village}
                />
              </div>
            </div>
          </div>

          {/* SECTION 3 — BUDGET */}
          <div className="space-y-4 pb-6 border-b border-white/12">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 font-black text-sm flex items-center justify-center border border-emerald-400/30">
                3
              </div>
              <div>
                <h3 className="text-base font-bold text-white">3. Your Farming Budget</h3>
                <p className="text-xs text-white/60">Enter the amount you can spend on crop cultivation</p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <Input
                label="Available Budget"
                type="number"
                placeholder="Enter your budget"
                value={budget}
                onChange={(e) => {
                  setBudget(e.target.value);
                  if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                }}
                leftPrefix="₹"
                error={errors.budget}
                helperText="Helps recommend crops that fit within your financial capacity"
              />

              {/* Quick Select Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-white/60 font-medium mr-1">Quick Select:</span>
                {[
                  { label: '₹25,000', value: '25000' },
                  { label: '₹50,000', value: '50000' },
                  { label: '₹1,00,000', value: '100000' },
                  { label: '₹2,00,000', value: '200000' }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    id={`btn-budget-${item.value}`}
                    onClick={() => {
                      setBudget(item.value);
                      if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                    }}
                    className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
                      budget === item.value
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold shadow-xs'
                        : 'bg-white/5 border-white/15 text-white/80 hover:bg-white/10 hover:border-white/25'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 4 — SEASON */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 font-black text-sm flex items-center justify-center border border-emerald-400/30">
                4
              </div>
              <div>
                <h3 className="text-base font-bold text-white">4. Growing Season</h3>
                <p className="text-xs text-white/60">Select the current agricultural crop season</p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <Select
                label="Select the current crop season"
                value={season}
                onChange={(e) => {
                  setSeason(e.target.value as Season);
                  if (errors.season) setErrors((prev) => ({ ...prev, season: undefined }));
                }}
                options={[
                  { value: 'Kharif', label: 'Kharif' },
                  { value: 'Rabi', label: 'Rabi' },
                  { value: 'Zaid', label: 'Zaid' }
                ]}
                error={errors.season}
              />

              {/* Season Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    season === 'Kharif'
                      ? 'bg-emerald-500/20 border-emerald-400 font-bold text-emerald-300 ring-1 ring-emerald-400'
                      : 'bg-white/5 border-white/15 text-white/70 hover:bg-white/10'
                  }`}
                  onClick={() => setSeason('Kharif')}
                >
                  <span className="font-bold text-emerald-300 block mb-0.5">🌾 Kharif</span>
                  <span>Generally associated with the monsoon season (June to October).</span>
                </div>

                <div
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    season === 'Rabi'
                      ? 'bg-amber-500/20 border-amber-400 font-bold text-amber-300 ring-1 ring-amber-400'
                      : 'bg-white/5 border-white/15 text-white/70 hover:bg-white/10'
                  }`}
                  onClick={() => setSeason('Rabi')}
                >
                  <span className="font-bold text-amber-300 block mb-0.5">❄️ Rabi</span>
                  <span>Generally associated with the winter season (October to March).</span>
                </div>

                <div
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    season === 'Zaid'
                      ? 'bg-teal-500/20 border-teal-400 font-bold text-teal-300 ring-1 ring-teal-400'
                      : 'bg-white/5 border-white/15 text-white/70 hover:bg-white/10'
                  }`}
                  onClick={() => setSeason('Zaid')}
                >
                  <span className="font-bold text-teal-300 block mb-0.5">☀️ Zaid</span>
                  <span>Generally associated with the summer period between Rabi and Kharif.</span>
                </div>
              </div>
            </div>
          </div>

          {/* FORM BUTTONS */}
          <div className="pt-4 border-t border-white/12 flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="ghost"
              disabled={isLoading}
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="primary"
              id="btn-modal-submit-recommendation"
              disabled={isLoading}
              leftIcon={<Sprout className="w-4 h-4" />}
            >
              {isLoading ? 'Analyzing...' : 'Get Recommendation'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* LOGIN PROMPT MODAL */}
      <LoginPromptModal
        isOpen={showLoginPrompt}
        onClose={() => setShowLoginPrompt(false)}
      />
    </div>
  );
};

