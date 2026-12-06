import { Button as UiButton } from '@ui-sdk/react/button'
import { cn } from '../../lib/utils'

// `asChild` renders the button's child element (for example a link) with the
// button's behavior, using ui-sdk's `render` prop.
export function Button({ className = '', variant = 'default', asChild = false, children, ...props }) {
  const classes = cn(
    'ui-button',
    variant === 'outline' && 'ui-button--outline',
    variant === 'ghost' && 'ui-button--ghost',
    className,
  )

  if (asChild) {
    return <UiButton className={classes} render={children} {...props} />
  }

  return (
    <UiButton className={classes} {...props}>
      {children}
    </UiButton>
  )
}
