import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  MapPin,
  Building2,
  Sofa,
  Layers,
  Car,
  Calendar,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { Spinner } from '@/components/ui/spinner/spinner'
import { Button } from '@/components/ui/button/button'
import { Dialog } from '@/components/ui/dialog/dialog'
import { WishlistButton } from '@/features/wishlist/components/wishlist-button'
import { VisitForm } from '@/features/visits/components/visit-form'
import { useProperty } from '@/features/properties/api'
import { formatPrice, formatDate } from '@/utils/format'

const furnishedLabels = {
  furnished: 'Furnished',
  semi: 'Semi-Furnished',
  unfurnished: 'Unfurnished',
}

export default function PropertyPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: property, isLoading, error } = useProperty(id ?? '')
  const [imageIndex, setImageIndex] = useState(0)
  const [isVisitOpen, setIsVisitOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-red-600">Failed to load property details.</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" />
          Go back
        </Button>
      </div>
    )
  }

  const images = property.images.length > 0 ? property.images : []
  const currentImage = images[imageIndex]

  const prevImage = () => setImageIndex((i) => (i > 0 ? i - 1 : images.length - 1))
  const nextImage = () => setImageIndex((i) => (i < images.length - 1 ? i + 1 : 0))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to listings
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Images + Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image Gallery */}
          <div className="relative bg-gray-100 rounded-2xl overflow-hidden aspect-video">
            {currentImage ? (
              <img
                src={currentImage.url}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Building2 className="h-16 w-16 text-gray-300" />
              </div>
            )}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImageIndex(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === imageIndex ? 'w-6 bg-white' : 'w-2 bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setImageIndex(i)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === imageIndex ? 'border-blue-500' : 'border-transparent'
                  }`}
                >
                  <img src={img.url} alt="" className="h-16 w-24 object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Title + Wishlist */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{property.title}</h1>
                <div className="flex items-center gap-1.5 mt-2 text-gray-500">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {property.address}, {property.locality}, {property.city}
                  </span>
                </div>
              </div>
              <WishlistButton propertyId={property.id} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="flex items-center gap-1 text-sm bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full font-medium">
                <Building2 className="h-4 w-4" />
                {property.type}
              </span>
              <span className="flex items-center gap-1 text-sm bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
                <Sofa className="h-4 w-4" />
                {furnishedLabels[property.furnished]}
              </span>
              {property.parking && (
                <span className="flex items-center gap-1 text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full">
                  <Car className="h-4 w-4" />
                  Parking
                </span>
              )}
            </div>
          </div>

          {/* Specs */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Property Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {property.areaSqft && (
                <div>
                  <p className="text-xs text-gray-500">Area</p>
                  <p className="text-sm font-medium text-gray-900">{property.areaSqft} sqft</p>
                </div>
              )}
              {property.floor !== null && (
                <div>
                  <p className="text-xs text-gray-500">Floor</p>
                  <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                    <Layers className="h-4 w-4" />
                    {property.floor}
                    {property.totalFloors ? ` of ${property.totalFloors}` : ''}
                  </p>
                </div>
              )}
              {property.availableFrom && (
                <div>
                  <p className="text-xs text-gray-500">Available From</p>
                  <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(property.availableFrom)}
                  </p>
                </div>
              )}
            </div>

            {property.description && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{property.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Price + Owner + Visit */}
        <div className="space-y-4">
          {/* Price Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-20">
            <p className="text-3xl font-bold text-blue-600">{formatPrice(property.price)}</p>
            <p className="text-sm text-gray-500 mt-1">per month</p>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Owner Details</h3>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                  <User className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{property.ownerName}</p>
                  <p className="text-xs text-gray-500">Property Owner</p>
                </div>
              </div>
              {property.ownerPhone && (
                <a
                  href={`tel:${property.ownerPhone}`}
                  className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-1"
                >
                  <Phone className="h-4 w-4" />
                  {property.ownerPhone}
                </a>
              )}
            </div>

            <Button
              variant="primary"
              block
              className="mt-6"
              onClick={() => setIsVisitOpen(true)}
            >
              <Calendar className="h-4 w-4" />
              Schedule a Visit
            </Button>
          </div>
        </div>
      </div>

      {/* Visit Dialog */}
      <Dialog
        title="Schedule a Visit"
        description="Request a visit with the property owner"
        isOpen={isVisitOpen}
        onClose={() => setIsVisitOpen(false)}
      >
        <VisitForm
          propertyId={property.id}
          onSuccess={() => setIsVisitOpen(false)}
        />
      </Dialog>
    </div>
  )
}
