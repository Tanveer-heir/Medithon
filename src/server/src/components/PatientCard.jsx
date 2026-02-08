import { useState, useCallback, forwardRef, useImperativeHandle } from 'react'
import Dropdown from './Dropdown'
import Checkbox from './Checkbox'
import {
  primaryConditionOptions,
  existingDrugsOptions,
  contraIndicationsOptions,
  sideEffectsOptions,
} from '../data/mockPatientForm'

const initialFormState = {
  age: '',
  sex: '',
  primaryCondition: [],
  sideEffects: [],
  existingDrugs: '',
  contraIndications: [],
}

/**
 * Patient details card: elevation shadow, soft focus glow. No overflow-hidden so dropdowns are not clipped.
 * Exposes resetForm() via ref to clear all inputs and dropdown state.
 */
const PatientCard = forwardRef(function PatientCard({ onGetRecommendations, recommendations, recommendationError, isSubmitting }, ref) {
  const [form, setForm] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [openDropdownId, setOpenDropdownId] = useState(null)

  useImperativeHandle(ref, () => ({
    resetForm() {
      // Reset all fields to initial state, including multi-selects and text
      setForm({
        age: '',
        sex: '',
        primaryCondition: '',
        sideEffects: [],
        existingDrugs: '',
        contraIndications: [],
      })
      setErrors({})
      setOpenDropdownId(null)
    },
  }), [])

  const update = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }, [])

  const validate = useCallback(() => {
    const next = {}
    const ageNum = Number(form.age)
    if (form.age === '' || form.age == null) {
      next.age = 'Age is required'
    } else if (Number.isNaN(ageNum) || ageNum <= 0) {
      next.age = 'Age must be greater than 0'
    } else if (ageNum > 150) {
      next.age = 'Please enter a valid age'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }, [form.age])

  const handleGetRecommendations = useCallback(async () => {
    if (!form.primaryCondition || form.primaryCondition.length === 0) {
      // Note: Error handling moved to parent
      return
    }

    await onGetRecommendations(form)
  }, [form, onGetRecommendations])

  return (
    <article className="w-full max-w-md rounded-3xl bg-dark-card overflow-visible shadow-float-lg">
      <header className="bg-dark-surface/80 px-5 py-3.5 rounded-t-3xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]">
        <h2 className="text-base font-medium text-slate-100 tracking-tight">
          Enter Patient Details
        </h2>
      </header>
      <form
        className="p-5 space-y-4 overflow-visible rounded-b-3xl bg-dark-card"
        onSubmit={(e) => {
          e.preventDefault()
          handleGetRecommendations()
        }}
      >
        {/* Age + Sex: one row, aligned */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="w-1/2 min-w-[120px]">
            <input
              id="patient-age"
              type="number"
              min={1}
              max={150}
              value={form.age}
              onChange={(e) => update('age', e.target.value)}
              onBlur={() => form.age && validate()}
              placeholder="Age"
              className="w-full h-10 px-3 rounded-xl bg-dark-surface text-slate-100 text-sm placeholder-slate-500 shadow-input-soft focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-card invalid:shadow-[0_0_0_1px_rgba(239,68,68,0.5)]"
              aria-invalid={!!errors.age}
              aria-describedby={errors.age ? 'age-error' : undefined}
              aria-label="Age"
            />
            {errors.age && (
              <p id="age-error" className="mt-1 text-xs text-red-400" role="alert">
                {errors.age}
              </p>
            )}
          </div>
          <div className="flex items-center gap-5">
            <Checkbox
              id="sex-m"
              name="sex"
              label="Male"
              checked={form.sex === 'M'}
              onChange={(checked) => update('sex', checked ? 'M' : '')}
            />
            <Checkbox
              id="sex-f"
              name="sex"
              label="Female"
              checked={form.sex === 'F'}
              onChange={(checked) => update('sex', checked ? 'F' : '')}
            />
          </div>
        </div>

        <Dropdown
          id="primary-condition"
          placeholder="Primary Conditions"
          value={form.primaryCondition}
          onChange={(v) => update('primaryCondition', v)}
          options={primaryConditionOptions}
          multi={true}
          openId={openDropdownId}
          onOpen={setOpenDropdownId}
        />

        <Dropdown
          id="side-effects"
          placeholder="Side Effects to Avoid"
          value={form.sideEffects}
          onChange={(v) => update('sideEffects', v)}
          options={sideEffectsOptions}
          multi={true}
          openId={openDropdownId}
          onOpen={setOpenDropdownId}
        />


        <Dropdown
          id="existing-drugs"
          placeholder="Existing Medications"
          value={form.existingDrugs}
          onChange={(v) => update('existingDrugs', v)}
          options={existingDrugsOptions}
          multi={false}
          openId={openDropdownId}
          onOpen={setOpenDropdownId}
        />

        <Dropdown
          id="contra-indications"
          placeholder="Contraindications"
          value={form.contraIndications}
          onChange={(v) => update('contraIndications', v)}
          options={contraIndicationsOptions}
          multi={true}
          openId={openDropdownId}
          onOpen={setOpenDropdownId}
        />

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-2xl bg-accent-teal text-white text-sm font-medium text-center shadow-[0_1px_0_rgba(255,255,255,0.08),0_4px_16px_rgba(0,0,0,0.12)] hover:bg-accent-emerald hover:shadow-[0_1px_0_rgba(255,255,255,0.1),0_6px_20px_rgba(0,0,0,0.16)] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2),0_2px_8px_rgba(0,0,0,0.08)] transition-[box-shadow,background-color] duration-300 ease-in-out focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal/25 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
          >
            {isSubmitting ? 'Getting Recommendations...' : 'Get Recommendations'}
          </button>
          {recommendationError && (
            <p className="mt-2 text-xs text-red-400" role="alert">
              {recommendationError}
            </p>
          )}
          {!recommendationError && recommendations.length === 0 && !isSubmitting && (
            <p className="mt-2 text-xs text-slate-500">
              Recommendations will appear on the Medicine Details tab after submission.
            </p>
          )}
        </div>
      </form>
    </article>
  )
})

export default PatientCard
