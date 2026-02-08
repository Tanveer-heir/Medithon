import { useState, useRef, useCallback } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import PatientCard from '../components/PatientCard'
import DrugDetails from '../components/DrugDetails'
import ChatContainer from '../components/chat/ChatContainer'
import GlowAccent from '../components/GlowAccent'
import SegmentedToggle from '../components/SegmentedToggle'

/**
 * YourPharma landing layout: header, global search, two-column body.
 * Card on LEFT; right section for visual balance. Gradient + noise + medical pattern.
 */
export default function Home() {
  const [detailsView, setDetailsView] = useState('patient')
  const [recommendations, setRecommendations] = useState([])
  const [recommendationError, setRecommendationError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchResult, setSearchResult] = useState(null)
  const [searchError, setSearchError] = useState('')
  const patientCardRef = useRef(null)
  const drugDetailsRef = useRef(null)

  const handleGetRecommendations = useCallback(async (formData) => {
    console.log('handleGetRecommendations called with:', formData)
    const { primaryCondition, sideEffects, existingDrugs, contraIndications } = formData

    if (!primaryCondition || primaryCondition.length === 0) {
      console.log('No primary conditions selected')
      setRecommendationError('Select at least one primary condition to continue.')
      setRecommendations([])
      return
    }

    console.log('Validation passed, making API call')
    // Map contraindications to patient_flags (true/false)
    const patientFlags = (contraIndications || []).reduce((acc, flag) => {
      acc[flag] = true
      return acc
    }, {})

    // Omit age and sex from payload
    const payload = {
      condition_queries: primaryCondition || [],
      current_meds: existingDrugs ? [existingDrugs] : [],
      patient_flags: patientFlags,
      avoid_side_effect_terms: sideEffects || [],
      constraints: {},
      max_price_inr: 500,
      top_k: 5,
      safety_filter: "exclude_avoid",
    }
    console.log('Sending /recommend payload:', payload)

    const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

    setIsSubmitting(true)
    setRecommendationError('')
    setRecommendations([])
    setSearchResult(null) // Clear any search results

    try {
      console.log('Making fetch request to:', `${baseUrl}/recommend`)
      const response = await fetch(`${baseUrl}/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      console.log('Response status:', response.status)
      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}))
        const message = errorBody.detail || 'Failed to fetch recommendations.'
        throw new Error(message)
      }

      const data = await response.json()
      console.log('Received /recommend response:', data)
      setRecommendations(Array.isArray(data) ? data : [])
      // Automatically navigate to medicine details
      setDetailsView('medicine')
    } catch (err) {
      console.log('Error in API call:', err)
      setRecommendationError(err instanceof Error ? err.message : 'Failed to fetch recommendations.')
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  const handleDrugSearch = useCallback(async (drugName) => {
    console.log('handleDrugSearch called with:', drugName)

    if (!drugName || drugName.trim().length === 0) {
      setSearchError('Please enter a drug name to search.')
      return
    }

    const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

    setIsSubmitting(true)
    setSearchError('')
    setSearchResult(null)
    setRecommendations([]) // Clear any existing recommendations

    try {
      console.log('Making fetch request to:', `${baseUrl}/drug/search`)
      const response = await fetch(`${baseUrl}/drug/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          drug_name: drugName.trim(),
          other_drugs: [] // Could be extended to check interactions
        }),
      })

      console.log('Response status:', response.status)
      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}))
        const message = errorBody.detail || 'Failed to search for drug.'
        throw new Error(message)
      }

      const data = await response.json()
      console.log('Received /drug/search response:', data)

      // Transform the API response to match the format expected by DrugDetails
      const transformedDrug = {
        drug_id: data.drug.drug_id,
        drug_name: data.drug.drug_name,
        brand_name: data.drug.brand_name,
        drugbank_id: data.drug.drugbank_id,
        price_inr: data.drug.price_inr,
        manufacturer: data.drug.manufacturer,
        therapeutic_class: data.drug.therapeutic_class,
        chemical_class: data.drug.chemical_class,
        habit_forming: data.drug.habit_forming,
        primary_ingredient: data.drug.primary_ingredient,
        primary_strength: data.drug.primary_strength,
        active_ingredients: data.drug.primary_ingredient, // Simplified
        uses: data.drug.uses,
        side_effects: data.drug.side_effects,
        substitutes: 'N/A', // Not available in search response
        medicine_desc: data.drug.medicine_desc,
        HOW_TO_USE: data.drug.how_to_use,
        HOW_WORKS: data.drug.how_it_works,
        QUICK_TIPS: data.drug.quick_tips,
        SAFETY_ADVICE_TO_ALCOHOL: data.drug.safety_advice?.alcohol,
        SAFETY_ADVICE_TO_PREGNANCY: data.drug.safety_advice?.pregnancy,
        SAFETY_ADVICE_TO_BREAST_FEEDING: data.drug.safety_advice?.breast_feeding,
        SAFETY_ADVICE_TO_DRIVING: data.drug.safety_advice?.driving,
        SAFETY_ADVICE_TO_KIDNEY: data.drug.safety_advice?.kidney,
        SAFETY_ADVICE_TO_LIVER: data.drug.safety_advice?.liver,
        safety: 'safe', // Default since we searched for it
        safety_notes: '',
        score: 1.0, // Full score for searched drug
        interactions: data.interactions || []
      }

      setSearchResult(transformedDrug)
      setRecommendations([transformedDrug]) // Set as single-item array for DrugDetails
      // Automatically navigate to medicine details
      setDetailsView('medicine')
    } catch (err) {
      console.log('Error in drug search:', err)
      setSearchError(err instanceof Error ? err.message : 'Failed to search for drug.')
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg bg-dark-gradient relative">
      {/* Background: z-0 */}
      <div className="fixed inset-0 noise-overlay z-0" aria-hidden="true" />
      <div className="pattern-layer fixed inset-0 z-0 opacity-[0.045]" aria-hidden="true">
        <svg className="w-full h-full text-slate-500" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pills" x="0" y="0" width="120" height="80" patternUnits="userSpaceOnUse">
              <ellipse cx="30" cy="40" rx="18" ry="8" fill="currentColor" />
              <ellipse cx="90" cy="35" rx="14" ry="6" fill="currentColor" />
            </pattern>
            <pattern id="ecg" x="0" y="0" width="200" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 L40 50 L50 30 L60 70 L70 50 L200 50" stroke="currentColor" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pills)" />
          <rect width="100%" height="40%" y="60%" fill="url(#ecg)" />
        </svg>
      </div>

      {/* Glow layers at root: z-10, fixed, not inside clipped containers */}
      <GlowAccent variant="card" className="fixed left-0 top-0 w-[55%] h-[75%] max-w-[600px]" />
      <GlowAccent variant="chat" className="fixed right-0 top-0 w-[55%] h-[60%] max-w-[600px]" />
      <GlowAccent variant="ambient" className="fixed left-0 top-0 w-[40%] h-[40%]" />

      {/* UI: z-20 */}
      <div className="relative z-20 flex flex-col min-h-screen">
        <Header />
        <SearchBar onSearch={handleDrugSearch} />

        {/* Main body: left half = card centered at geometric midpoint; right half = chatbot */}
        <main className="flex-1 flex w-full min-h-0 overflow-visible relative z-20">
          {/* Left half: card at geometric midpoint, vertically centered */}
          <div className="w-full sm:w-1/2 sm:min-w-0 sm:flex-shrink-0 flex items-center justify-center py-4 sm:py-6 overflow-visible relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-dark-bg/30 to-transparent pointer-events-none" aria-hidden="true" />
            <div className="relative z-10 w-[448px] px-4 sm:px-0 flex flex-col items-stretch gap-4">
              <div className="-mt-10">
                <SegmentedToggle value={detailsView} onChange={setDetailsView} />
              </div>
              {detailsView === 'patient' ? (
                <>
                  <PatientCard
                    ref={patientCardRef}
                    onGetRecommendations={handleGetRecommendations}
                    recommendations={recommendations}
                    recommendationError={recommendationError}
                    isSubmitting={isSubmitting}
                  />
                  <div className="mt-3 w-full">
                    <button
                      type="button"
                      onClick={() => patientCardRef.current?.resetForm?.()}
                      className="w-full py-3 rounded-2xl bg-dark-surface text-white text-sm font-medium text-center shadow-[0_1px_0_rgba(255,255,255,0.06),0_4px_16px_rgba(0,0,0,0.12)] hover:bg-dark-card hover:shadow-[0_1px_0_rgba(255,255,255,0.08),0_6px_20px_rgba(0,0,0,0.16)] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2),0_2px_8px_rgba(0,0,0,0.08)] transition-[box-shadow,background-color] duration-300 ease-in-out focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal/25 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                    >
                      Reset
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <DrugDetails ref={drugDetailsRef} recommendations={recommendations} isSearchResult={!!searchResult} />
                  <div className="mt-3 w-full">
                    <button
                      type="button"
                      onClick={() => drugDetailsRef.current?.handleExport?.()}
                      className="w-full py-3 rounded-2xl bg-dark-surface text-white text-sm font-medium text-center shadow-[0_1px_0_rgba(255,255,255,0.06),0_4px_16px_rgba(0,0,0,0.12)] hover:bg-dark-card hover:shadow-[0_1px_0_rgba(255,255,255,0.08),0_6px_20px_rgba(0,0,0,0.16)] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2),0_2px_8px_rgba(0,0,0,0.08)] transition-[box-shadow,background-color] duration-300 ease-in-out focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal/25 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                    >
                      Export as JSON
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* Right half: chatbot panel, padded from viewport right edge */}
          <div className="hidden sm:flex flex-1 min-w-0 min-h-0 flex-col relative pr-4 overflow-hidden">
            <ChatContainer />
          </div>
        </main>
      </div>
    </div>
  )
}
