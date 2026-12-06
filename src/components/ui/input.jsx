import { Input as UiInput } from '@ui-sdk/react/input'
import { cn } from '../../lib/utils'

export function Input({ className = '', ...props }) {
  return <UiInput className={cn('ui-input', className)} {...props} />
}
