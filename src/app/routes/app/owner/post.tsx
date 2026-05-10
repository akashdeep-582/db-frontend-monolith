import { ContentLayout } from '@/components/layouts/content-layout'
import { PostPropertyForm } from '@/features/owner/components/post-property-form'

export default function PostPropertyPage() {
  return (
    <ContentLayout title="Post a Property">
      <div className="max-w-3xl">
        <p className="text-gray-500 mb-6 text-sm">
          Fill in the details below. Your listing will be reviewed and published within 24 hours.
        </p>
        <PostPropertyForm />
      </div>
    </ContentLayout>
  )
}
