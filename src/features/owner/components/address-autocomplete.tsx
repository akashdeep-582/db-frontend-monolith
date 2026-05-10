import { useRef } from 'react'
import { env } from '@/config/env'
import { Input } from '@/components/ui/form/input'

interface AddressAutocompleteProps {
  value: string
  onChange: (address: string, city: string, locality: string) => void
  error?: string
}

function PlainInput({ value, onChange, error }: AddressAutocompleteProps) {
  return (
    <Input
      label="Address"
      placeholder="Enter full address"
      value={value}
      onChange={(e) => onChange(e.target.value, '', '')}
      error={error}
    />
  )
}

function GoogleAutocomplete({ value, onChange, error }: AddressAutocompleteProps) {
  // Dynamic import to avoid issues when API key is missing
  const inputRef = useRef<HTMLInputElement>(null)

  const handleLoad = () => {
    if (!inputRef.current || typeof window === 'undefined') return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const google = (window as any).google
    if (!google?.maps?.places) return

    const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
      componentRestrictions: { country: 'in' },
      fields: ['address_components', 'formatted_address'],
    })

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace()
      const formattedAddress = place.formatted_address ?? ''
      let city = ''
      let locality = ''

      for (const component of place.address_components ?? []) {
        if (component.types.includes('locality')) {
          locality = component.long_name as string
        }
        if (component.types.includes('administrative_area_level_2') || component.types.includes('administrative_area_level_1')) {
          city = city || (component.long_name as string)
        }
      }

      onChange(formattedAddress, city, locality)
    })
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
      <input
        ref={(el) => {
          (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = el
          if (el) handleLoad()
        }}
        defaultValue={value}
        placeholder="Start typing an address..."
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}

export function AddressAutocomplete(props: AddressAutocompleteProps) {
  if (!env.googleMapsApiKey) {
    return <PlainInput {...props} />
  }
  return <GoogleAutocomplete {...props} />
}
