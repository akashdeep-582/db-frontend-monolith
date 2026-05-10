import { Heart } from 'lucide-react'
import { useWishlist, useAddToWishlist, useRemoveFromWishlist } from '../api'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { cn } from '@/utils/cn'

interface WishlistButtonProps {
  propertyId: string
}

export function WishlistButton({ propertyId }: WishlistButtonProps) {
  const { data: wishlist } = useWishlist()
  const addMutation = useAddToWishlist()
  const removeMutation = useRemoveFromWishlist()
  const addNotification = useNotificationsStore((s) => s.addNotification)

  const isWishlisted = wishlist?.some((item) => item.propertyId === propertyId) ?? false
  const isPending = addMutation.isPending || removeMutation.isPending

  const handleToggle = async () => {
    try {
      if (isWishlisted) {
        await removeMutation.mutateAsync(propertyId)
        addNotification({ type: 'success', title: 'Removed from wishlist' })
      } else {
        await addMutation.mutateAsync(propertyId)
        addNotification({ type: 'success', title: 'Added to wishlist' })
      }
    } catch {
      addNotification({ type: 'error', title: 'Failed to update wishlist' })
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className={cn(
        'p-2 rounded-full border transition-all',
        isWishlisted
          ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100'
          : 'bg-white border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400',
        isPending && 'opacity-50 cursor-not-allowed'
      )}
    >
      <Heart className={cn('h-5 w-5', isWishlisted && 'fill-current')} />
    </button>
  )
}
