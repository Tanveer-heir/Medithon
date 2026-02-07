import { useState, useCallback, forwardRef, useImperativeHandle } from 'react'
import Dropdown from './Dropdown'
import Checkbox from './Checkbox'
import {
  primaryConditionOptions,
  symptomOptions,
  existingDrugsOptions,
  contraIndicationsOptions,
} from '../data/mockPatientForm'

const initialFormState = {
  age: '',
  sex: '',
  primaryCondition: '',
  symptoms: [],
  existingDrugs: '',
  contraIndications: [],
}

/**
 * Patient details card: elevation shadow, soft focus glow. No overflow-hidden so dropdowns are not clipped.
 * Exposes resetForm() via ref to clear all inputs and dropdown state.
 */
const PatientCard = forwardRef(function PatientCard(_, ref) {
  const [form, setForm] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [openDropdownId, setOpenDropdownId] = useState(null)

  useImperativeHandle(ref, () => ({
    resetForm() {
      setForm(initialFormState)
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

  return (
    <article className="w-full max-w-md rounded-3xl bg-dark-card overflow-visible shadow-float-lg">
      <header className="bg-dark-surface/80 px-5 py-3.5 rounded-t-3xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]">
        <h2 className="text-base font-medium text-slate-100 tracking-tight">
          Enter Patient Details
        </h2>
      </header>
      <form className="p-5 space-y-4 overflow-visible rounded-b-3xl bg-dark-card" onSubmit={(e) => e.preventDefault()}>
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
              placeholder="age"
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
          placeholder="Primary Condition"
          value={form.primaryCondition}
          onChange={(v) => update('primaryCondition', v)}
          options={primaryConditionOptions}
          multi={false}
          openId={openDropdownId}
          onOpen={setOpenDropdownId}
        />

        <Dropdown
          id="symptoms"
          placeholder="Symptoms"
          value={form.symptoms}
          onChange={(v) => update('symptoms', v)}
          options={symptomOptions}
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
          placeholder="Contra-Indications"
          value={form.contraIndications}
          onChange={(v) => update('contraIndications', v)}
          options={contraIndicationsOptions}
          multi={true}
          openId={openDropdownId}
          onOpen={setOpenDropdownId}
        />
      </form>
    </article>
  )
})

export default PatientCard
