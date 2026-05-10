import { cn } from '@/utils/cn'

interface ToggleOption {
  value: string
  label: string
}

interface ToggleGroupProps {
  options: ToggleOption[]
  value: string
  onChange: (value: string) => void
  label?: string
}

export function ToggleGroup({ options, value, onChange, label }: ToggleGroupProps) {
  return (
    <div className="w-full">
      {label && <p className="block text-sm font-medium text-gray-700 mb-2">{label}</p>}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors',
              value === opt.value
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
