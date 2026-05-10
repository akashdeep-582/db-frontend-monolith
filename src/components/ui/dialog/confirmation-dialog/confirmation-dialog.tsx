import { Dialog } from '../dialog'
import { Button } from '@/components/ui/button/button'

interface ConfirmationDialogProps {
  title: string
  body: string
  confirmButton?: React.ReactNode
  onConfirm: () => void
  isPending?: boolean
  trigger: React.ReactElement
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function ConfirmationDialog({
  title,
  body,
  confirmButton,
  onConfirm,
  isPending = false,
  trigger,
  isOpen,
  onOpenChange,
}: ConfirmationDialogProps) {
  return (
    <>
      {trigger}
      <Dialog
        title={title}
        isOpen={isOpen}
        onClose={() => onOpenChange(false)}
        size="sm"
      >
        <p className="text-sm text-gray-600 mb-6">{body}</p>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>
            Cancel
          </Button>
          {confirmButton ?? (
            <Button variant="danger" onClick={onConfirm} loading={isPending}>
              Confirm
            </Button>
          )}
        </div>
      </Dialog>
    </>
  )
}
