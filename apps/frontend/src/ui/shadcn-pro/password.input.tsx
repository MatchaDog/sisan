import { IconEye, IconEyeOff } from '@tabler/icons-react'
import * as React from 'react'

import { Button } from '../shadcn/button'
import { Input } from '../shadcn/input'
import { cn } from '../utils'

export const PasswordInput = ({ className, ref, ...props }: React.ComponentProps<'input'>) => {
  const [showPassword, setShowPassword] = React.useState(false)
  const disabled = props.value === '' || props.value === undefined || props.disabled

  return (
    <div className='relative'>
      <Input
        type={showPassword ? 'text' : 'password'}
        className={cn('hide-password-toggle pr-10', className)}
        ref={ref}
        {...props}
      />
      <Button
        type='button'
        variant='ghost'
        size='sm'
        className='absolute z-[2] right-0 top-0 h-full px-3 py-2 hover:bg-transparent'
        onClick={() => setShowPassword((prev) => !prev)}
        disabled={disabled}
      >
        {showPassword && !disabled ? (
          <IconEye className='h-4 w-4' aria-hidden='true' />
        ) : (
          <IconEyeOff className='h-4 w-4' aria-hidden='true' />
        )}
        <span className='sr-only'>{showPassword ? 'Hide password' : 'Show password'}</span>
      </Button>

      <style>{`
					.hide-password-toggle::-ms-reveal,
					.hide-password-toggle::-ms-clear {
						visibility: hidden;
						pointer-events: none;
						display: none;
					}
				`}</style>
    </div>
  )
}
