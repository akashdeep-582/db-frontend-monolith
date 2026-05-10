import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/form/input'
import { Select } from '@/components/ui/form/select'
import type { PropertyFilters } from '../types'

const propertyTypeOptions = [
  { value: '', label: 'All Types' },
  { value: '1BHK', label: '1 BHK' },
  { value: '2BHK', label: '2 BHK' },
  { value: '3BHK', label: '3 BHK' },
  { value: 'Studio', label: 'Studio' },
  { value: 'Villa', label: 'Villa' },
]

const furnishedOptions = [
  { value: '', label: 'Any Furnishing' },
  { value: 'furnished', label: 'Furnished' },
  { value: 'semi', label: 'Semi-Furnished' },
  { value: 'unfurnished', label: 'Unfurnished' },
]

interface PropertyFiltersProps {
  onApply: (filters: PropertyFilters) => void
}

export function PropertyFiltersPanel({ onApply }: PropertyFiltersProps) {
  const [draft, setDraft] = useState<PropertyFilters>({
    city: '',
    type: '',
    furnished: '',
    min_price: '',
    max_price: '',
  })

  const handleApply = () => {
    onApply(draft)
  }

  const handleClear = () => {
    const cleared: PropertyFilters = { city: '', type: '', furnished: '', min_price: '', max_price: '' }
    setDraft(cleared)
    onApply(cleared)
  }

  const hasFilters = Object.values(draft).some((v) => v !== '')

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="h-4 w-4 text-gray-500" />
        <span className="text-sm font-semibold text-gray-700">Filters</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="City..."
            value={draft.city ?? ''}
            onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value }))}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <Select
          options={propertyTypeOptions}
          value={draft.type ?? ''}
          onChange={(e) => setDraft((d) => ({ ...d, type: e.target.value as PropertyFilters['type'] }))}
        />
        <Select
          options={furnishedOptions}
          value={draft.furnished ?? ''}
          onChange={(e) => setDraft((d) => ({ ...d, furnished: e.target.value as PropertyFilters['furnished'] }))}
        />
        <Input
          type="number"
          placeholder="Min price ₹"
          value={draft.min_price ?? ''}
          onChange={(e) => setDraft((d) => ({ ...d, min_price: e.target.value }))}
        />
        <Input
          type="number"
          placeholder="Max price ₹"
          value={draft.max_price ?? ''}
          onChange={(e) => setDraft((d) => ({ ...d, max_price: e.target.value }))}
        />
      </div>
      <div className="flex gap-2 mt-3">
        <Button variant="primary" size="sm" onClick={handleApply}>
          Apply Filters
        </Button>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={handleClear}>
            <X className="h-4 w-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  )
}
