import * as SeparatorPrimitive from '@radix-ui/react-separator'
import type * as React from 'react'

import { cn } from '../utils'

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  children,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot='separator-root'
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
        'relative group',
        className,
      )}
      {...props}
    >
      {children && (
        <span className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-block group-data-[orientation=horizontal]:px-4 group-data-[orientation=horizontal]:py-2 group-data-[orientation=vertical]:px-2 group-data-[orientation=vertical]:py-4 bg-white select-none'>
          {children}
        </span>
      )}
    </SeparatorPrimitive.Root>
  )
}

export { Separator }
