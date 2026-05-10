import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useCreateProperty, getImageUploadUrlApi, uploadImageToS3 } from '../api'
import { ImageUploader, type UploadFile } from './image-uploader'
import { AddressAutocomplete } from './address-autocomplete'
import { getApiError } from '@/utils/format'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import { ToggleGroup } from '@/components/ui/toggle-group/toggle-group'
import { paths } from '@/config/paths'
import type { PropertyType, FurnishedStatus } from '@/features/properties/types'

// Raw form values — all inputs are strings or booleans as the DOM gives them
interface FormValues {
  title: string
  type: PropertyType
  furnished: FurnishedStatus
  address: string
  city: string
  locality: string
  price: string
  area_sqft: string
  floor: string
  total_floors: string
  available_from: string
  parking: boolean
  description: string
}

const typeOptions = [
  { value: '1BHK', label: '1 BHK' },
  { value: '2BHK', label: '2 BHK' },
  { value: '3BHK', label: '3 BHK' },
  { value: 'Studio', label: 'Studio' },
  { value: 'Villa', label: 'Villa' },
]

const furnishedOptions = [
  { value: 'furnished', label: 'Furnished' },
  { value: 'semi', label: 'Semi-Furnished' },
  { value: 'unfurnished', label: 'Unfurnished' },
]

export function PostPropertyForm() {
  const navigate = useNavigate()
  const createProperty = useCreateProperty()
  const addNotification = useNotificationsStore((s) => s.addNotification)
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([])
  const [isUploading, setIsUploading] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      type: '2BHK',
      furnished: 'semi',
      parking: false,
      title: '',
      address: '',
      city: '',
      locality: '',
      price: '',
      area_sqft: '',
      floor: '',
      total_floors: '',
      available_from: '',
      description: '',
    },
  })

  const onSubmit = async (values: FormValues) => {
    // Manual validation for required fields
    if (!values.title || values.title.length < 5) {
      setError('title', { message: 'Title must be at least 5 characters' })
      return
    }
    if (!values.address || values.address.length < 5) {
      setError('address', { message: 'Address is required' })
      return
    }
    if (!values.city || values.city.length < 2) {
      setError('city', { message: 'City is required' })
      return
    }
    if (!values.locality || values.locality.length < 2) {
      setError('locality', { message: 'Locality is required' })
      return
    }
    const price = Number(values.price)
    if (!values.price || isNaN(price) || price < 1000) {
      setError('price', { message: 'Price must be at least ₹1,000' })
      return
    }

    try {
      const property = await createProperty.mutateAsync({
        title: values.title,
        city: values.city,
        locality: values.locality,
        address: values.address,
        price,
        type: values.type,
        furnished: values.furnished,
        parking: values.parking,
        description: values.description || undefined,
        area_sqft: values.area_sqft ? Number(values.area_sqft) : undefined,
        floor: values.floor ? Number(values.floor) : undefined,
        total_floors: values.total_floors ? Number(values.total_floors) : undefined,
        available_from: values.available_from || undefined,
      })

      if (uploadFiles.length > 0) {
        setIsUploading(true)
        try {
          for (const uploadFile of uploadFiles) {
            const { upload_url } = await getImageUploadUrlApi(
              property.id,
              uploadFile.file.name,
              uploadFile.file.type,
              uploadFile.isPrimary
            )
            await uploadImageToS3(upload_url, uploadFile.file)
          }
        } catch {
          addNotification({ type: 'info', title: 'Property created but image upload failed' })
        } finally {
          setIsUploading(false)
        }
      }

      addNotification({
        type: 'success',
        title: 'Property listed!',
        message: 'Your property is pending review.',
      })
      navigate(paths.app.owner.listings.getHref())
    } catch (err) {
      setError('root', { message: getApiError(err) })
    }
  }

  const loading = isSubmitting || isUploading

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-base font-semibold text-gray-900">Property Details</h2>

        <Input
          label="Listing Title"
          placeholder="e.g. Spacious 2BHK in Bandra West"
          error={errors.title?.message}
          {...register('title')}
        />

        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <ToggleGroup
              label="Property Type"
              options={typeOptions}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="furnished"
          render={({ field }) => (
            <ToggleGroup
              label="Furnishing Status"
              options={furnishedOptions}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-base font-semibold text-gray-900">Location</h2>

        <AddressAutocomplete
          value=""
          error={errors.address?.message}
          onChange={(address, city, locality) => {
            setValue('address', address, { shouldValidate: true })
            if (city) setValue('city', city, { shouldValidate: true })
            if (locality) setValue('locality', locality, { shouldValidate: true })
          }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="City"
            placeholder="Mumbai"
            error={errors.city?.message}
            {...register('city')}
          />
          <Input
            label="Locality"
            placeholder="Bandra West"
            error={errors.locality?.message}
            {...register('locality')}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-base font-semibold text-gray-900">Pricing &amp; Specs</h2>

        <Input
          label="Monthly Rent (₹)"
          type="number"
          placeholder="25000"
          error={errors.price?.message}
          {...register('price')}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Input label="Area (sqft)" type="number" placeholder="850" {...register('area_sqft')} />
          <Input label="Floor" type="number" placeholder="3" {...register('floor')} />
          <Input label="Total Floors" type="number" placeholder="10" {...register('total_floors')} />
        </div>

        <Input label="Available From" type="date" {...register('available_from')} />

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            {...register('parking')}
          />
          <span className="text-sm font-medium text-gray-700">Parking available</span>
        </label>

        <Textarea
          label="Description (optional)"
          placeholder="Describe your property — amenities, nearby landmarks, etc."
          {...register('description')}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-900">Photos</h2>
        <ImageUploader files={uploadFiles} onChange={setUploadFiles} />
      </div>

      {errors.root && (
        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{errors.root.message}</p>
      )}

      <Button type="submit" variant="primary" size="lg" block loading={loading}>
        {isUploading ? 'Uploading images...' : 'Submit Listing'}
      </Button>
    </form>
  )
}
