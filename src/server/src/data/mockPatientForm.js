/**
 * Dropdown data sourced from txt lists under src/data/front_end_usage.
 */

import conditionsRaw from '../../../data/front_end_usage/conditions_list.txt?raw'
import brandNamesRaw from '../../../data/front_end_usage/brand_names.txt?raw'
import sideEffectsRaw from '../../../data/front_end_usage/side_effects_list.txt?raw'

const toOptions = (raw) => {
  if (!raw) return []
  const seen = new Set()
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .filter((line) => {
      const key = line.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map((label) => ({ value: label, label }))
}

export const primaryConditionOptions = toOptions(conditionsRaw)

export const sideEffectsOptions = toOptions(sideEffectsRaw)

export const existingDrugsOptions = toOptions(brandNamesRaw)

export const contraIndicationsOptions = [
  { value: 'pregnancy', label: 'Pregnancy' },
  { value: 'renal_impairment', label: 'Renal impairment' },
  { value: 'hepatic_impairment', label: 'Hepatic impairment' },
  { value: 'cardiac_risk', label: 'Cardiac risk' },
  { value: 'organ_function_flags', label: 'Organ function flags' },
  { value: 'allergy_history', label: 'Allergy history' },
]
