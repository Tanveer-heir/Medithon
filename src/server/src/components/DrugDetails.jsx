import { forwardRef, useImperativeHandle, useEffect } from 'react'

const DrugDetails = forwardRef(function DrugDetails({ recommendations, isSearchResult = false }, ref) {
  // Use actual recommendations data, fallback to sample if empty
  const drugs = recommendations.length > 0 ? recommendations : [
    {
      drug_name: 'Sample Drug',
      brand_name: 'Sample Brand',
      drugbank_id: 'DB001',
      price: '₹100',
      active_ingredients: 'Active Ingredient A',
      uses: 'Treatment of sample condition',
      substitutes: 'Substitute Drug A, Substitute Drug B',
      medicine_desc: 'This is a sample medicine description for demonstration purposes.',
      manufacturer: 'Sample Manufacturer',
      safety: 'Safe',
      score: 0.95
    }
  ]

  const handleExport = () => {
    const dataStr = JSON.stringify(drugs, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = 'drug_recommendations.json'
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  useImperativeHandle(ref, () => ({
    handleExport
  }), [])

  useEffect(() => {
    console.log('DrugDetails recommendations updated:', recommendations)
  }, [recommendations])

  console.log('DrugDetails rendering with recommendations:', recommendations)

  return (
    <article className="w-full max-w-md rounded-3xl bg-dark-card overflow-visible shadow-float-lg">
      <header className="bg-dark-surface/80 px-5 py-3.5 rounded-t-3xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]">
        <h2 className="text-base font-medium text-slate-100 tracking-tight">
          {isSearchResult ? 
            (recommendations.length > 1 ? `Drug Search Results (${recommendations.length} drugs)` : 'Drug Search Result') : 
            `Drug Recommendations${recommendations.length > 0 ? ` (${recommendations.length} recommendations)` : ''}`
          }
        </h2>
      </header>
      <div className="p-5 rounded-b-3xl bg-dark-card max-h-96 overflow-y-auto drug-details-scroll space-y-4">
        {drugs.map((drug, index) => (
          <div key={index} className="rounded-2xl bg-dark-surface/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-100">
                {drug.brand_name}
              </h3>
              <span className="px-2 py-1 rounded-full bg-accent-teal/20 text-accent-teal text-xs font-medium">
                Score: {drug.score}
              </span>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <div><strong>Normalized Name:</strong> {drug.drug_name || 'N/A'}</div>
              <div><strong>DrugBank ID:</strong> {drug.drug_id || drug.drugbank_id || 'N/A'}</div>
              <div><strong>Price:</strong> {drug.price_inr ? `₹${drug.price_inr}` : 'N/A'}</div>
              <div><strong>Active Ingredients:</strong> {drug.primary_ingredient || drug.active_ingredients || 'N/A'}</div>
              <div><strong>Uses:</strong> {drug.uses || 'N/A'}</div>
              <div><strong>Substitutes:</strong> {drug.substitutes || 'N/A'}</div>
              <div><strong>Medicine Description:</strong> {drug.medicine_desc || 'N/A'}</div>
              <div><strong>Manufacturer:</strong> {drug.manufacturer || 'N/A'}</div>
              <div><strong>Safety:</strong> {drug.safety || 'N/A'}</div>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
})

export default DrugDetails