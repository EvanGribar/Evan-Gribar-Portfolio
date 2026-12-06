import { Textarea as UiTextarea } from '@ui-sdk/react/textarea'
import { cn } from '../../lib/utils'

export function Textarea({ className = '', ...props }) {
  return <UiTextarea className={cn('ui-textarea', className)} {...props} />
}
