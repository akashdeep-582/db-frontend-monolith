import { useCallback, useState } from 'react'
import { Upload, X, ImageIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface UploadFile {
  file: File
  preview: string
  isPrimary: boolean
}

interface ImageUploaderProps {
  files: UploadFile[]
  onChange: (files: UploadFile[]) => void
  maxFiles?: number
  maxSizeMB?: number
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export function ImageUploader({
  files,
  onChange,
  maxFiles = 10,
  maxSizeMB = 5,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addFiles = useCallback(
    (newFiles: FileList | null) => {
      if (!newFiles) return
      setError(null)

      const validFiles: UploadFile[] = []
      for (const file of Array.from(newFiles)) {
        if (!ACCEPTED_TYPES.includes(file.type)) {
          setError('Only JPEG, PNG, and WebP images are allowed')
          continue
        }
        if (file.size > maxSizeMB * 1024 * 1024) {
          setError(`Each image must be under ${maxSizeMB}MB`)
          continue
        }
        validFiles.push({
          file,
          preview: URL.createObjectURL(file),
          isPrimary: false,
        })
      }

      const merged = [...files, ...validFiles].slice(0, maxFiles)
      // Ensure first is primary
      const withPrimary = merged.map((f, i) => ({ ...f, isPrimary: i === 0 }))
      onChange(withPrimary)
    },
    [files, maxFiles, maxSizeMB, onChange]
  )

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index)
    const withPrimary = updated.map((f, i) => ({ ...f, isPrimary: i === 0 }))
    onChange(withPrimary)
  }

  return (
    <div className="space-y-3">
      {files.length < maxFiles && (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'relative border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer',
            isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          )}
        >
          <input
            type="file"
            multiple
            accept={ACCEPTED_TYPES.join(',')}
            onChange={(e) => addFiles(e.target.files)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-gray-700">
            Drag & drop images here, or click to browse
          </p>
          <p className="text-xs text-gray-500 mt-1">
            JPEG, PNG, WebP — max {maxSizeMB}MB each, up to {maxFiles} images
          </p>
        </div>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {files.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {files.map((f, i) => (
            <div key={i} className="relative group rounded-lg overflow-hidden border border-gray-200">
              <img
                src={f.preview}
                alt={`Upload ${i + 1}`}
                className="w-full h-24 object-cover"
              />
              {f.isPrimary && (
                <span className="absolute top-1 left-1 bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded">
                  Primary
                </span>
              )}
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          {files.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center h-24 text-gray-400">
              <ImageIcon className="h-8 w-8 mb-1" />
              <span className="text-xs">No images yet</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
