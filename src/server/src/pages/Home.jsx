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
  const [multiDrugResults, setMultiDrugResults] = useState([])
  const [isMultiDrugSearch, setIsMultiDrugSearch] = useState(false)
  const patientCardRef = useRef(null)
  const drugDetailsRef = useRef(null)
  const multiDrugTimeoutRef = useRef(null)
  const multiDrugResultsRef = useRef([])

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

    // Check if this might be part of a multi-drug search
    const isPartOfMultiSearch = isSubmitting || multiDrugResults.length > 0

    if (!isPartOfMultiSearch) {
      // Start new search
      setIsSubmitting(true)
      setSearchError('')
      setSearchResult(null)
      setRecommendations([])
      setMultiDrugResults([])
      multiDrugResultsRef.current = []
      setIsMultiDrugSearch(false)
    }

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

      if (isPartOfMultiSearch) {
        // Accumulate multi-drug results
        const newResults = [...multiDrugResultsRef.current, transformedDrug]
        multiDrugResultsRef.current = newResults
        setMultiDrugResults(newResults)
        setIsMultiDrugSearch(true)

        // Clear the timeout if it exists
        if (multiDrugTimeoutRef.current) {
          clearTimeout(multiDrugTimeoutRef.current)
        }

        // Set a timeout to finalize multi-drug search after a delay
        multiDrugTimeoutRef.current = setTimeout(() => {
          setRecommendations(multiDrugResultsRef.current)
          setSearchResult(multiDrugResultsRef.current[0]) // Show first result in details
          setDetailsView('medicine')
          setIsSubmitting(false)
          setIsMultiDrugSearch(false)
          setMultiDrugResults([])
          multiDrugResultsRef.current = []
        }, 3000) // 3 second delay to allow all results to accumulate

      } else {
        // Single drug search
        setSearchResult(transformedDrug)
        setRecommendations([transformedDrug])
        setDetailsView('medicine')
      }

    } catch (err) {
      console.log('Error in drug search:', err)
      setSearchError(err instanceof Error ? err.message : 'Failed to search for drug.')
      if (!isPartOfMultiSearch) {
        setIsSubmitting(false)
      }
    } finally {
      if (!isPartOfMultiSearch) {
        setIsSubmitting(false)
      }
    }
  }, [isSubmitting, multiDrugResults])

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg bg-dark-gradient relative">
      {/* Background: z-0 */}
      <div className="fixed inset-0 noise-overlay z-0" aria-hidden="true" />
      
      {/* Professional gradient background */}
      <div className="fixed inset-0 z-0 opacity-20" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/10 via-transparent to-teal-900/10" />
        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-cyan-500/5 to-transparent" />
      </div>

      {/* Subtle glow accents */}
      <GlowAccent variant="card" className="fixed left-0 top-0 w-[45%] h-[65%] max-w-[500px] opacity-60" />
      <GlowAccent variant="chat" className="fixed right-0 top-0 w-[45%] h-[55%] max-w-[500px] opacity-60" />

      {/* Main UI: z-20 */}
      <div className="relative z-20 flex flex-col h-full">
        <Header />
        
        {/* Main content area - structured and professional */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Search section */}
          <div className="flex-shrink-0 px-6 py-8">
            <SearchBar onSearch={handleDrugSearch} />
          </div>

          {/* Content area - no scrolling */}
          <div className="flex-1 flex min-h-0">
            {/* Left panel - Patient/Drug interface */}
            <div className="w-full lg:w-1/2 flex-shrink-0 flex flex-col justify-center px-6 lg:px-12">
              <div className="max-w-lg mx-auto w-full">
                {/* View toggle */}
                <div className="mb-8">
                  <SegmentedToggle value={detailsView} onChange={setDetailsView} />
                </div>

                {/* Main content card */}
                <div className="bg-dark-surface/80 backdrop-blur-sm rounded-3xl border border-dark-border/50 shadow-2xl p-8">
                  {detailsView === 'patient' ? (
                    <div className="space-y-6">
                      <PatientCard
                        ref={patientCardRef}
                        onGetRecommendations={handleGetRecommendations}
                        recommendations={recommendations}
                        recommendationError={recommendationError}
                        isSubmitting={isSubmitting}
                      />
                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => patientCardRef.current?.resetForm?.()}
                          className="w-full py-3 px-6 rounded-xl bg-dark-card border border-dark-border text-slate-300 text-sm font-medium hover:bg-dark-surface hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:border-accent-teal"
                        >
                          Reset Form
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <DrugDetails ref={drugDetailsRef} recommendations={recommendations} isSearchResult={!!searchResult} />
                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => drugDetailsRef.current?.handleExport?.()}
                          className="w-full py-3 px-6 rounded-xl bg-dark-card border border-dark-border text-slate-300 text-sm font-medium hover:bg-dark-surface hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:border-accent-teal"
                        >
                          Export Data
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right panel - Chat interface (desktop only) */}
            <div className="hidden lg:flex flex-1 min-w-0 flex-col justify-center pr-10">
              <div className="h-full max-h-[600px]">
                <ChatContainer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
