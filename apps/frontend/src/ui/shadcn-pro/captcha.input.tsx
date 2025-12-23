import { useCountdown } from '@/hooks'
import { Button, InputOTP, InputOTPGroup, InputOTPSlot, cn } from '@/ui'
import { IconCheck, IconLoader2 } from '@tabler/icons-react'
import { OTPInput, REGEXP_ONLY_DIGITS_AND_CHARS } from 'input-otp'
import { AnimatePresence, motion } from 'motion/react'
import * as React from 'react'

interface CaptchaInputProps extends React.HTMLAttributes<HTMLInputElement> {
  onSendCaptcha?: () => Promise<void> | void
  className?: string
}

export const CaptchaInput: React.FC<CaptchaInputProps> = ({ className, onSendCaptcha, ...props }) => {
  const { count, running, start } = useCountdown(60)
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'success' | 'countdown'>('idle')

  const handleSendCaptcha = async () => {
    if (running || status === 'sending') return

    setStatus('sending')
    try {
      if (onSendCaptcha) {
        await onSendCaptcha()
      }

      setStatus('success')

      window.setTimeout(() => {
        setStatus('countdown')
        start()
      }, 300)
    } catch (error) {
      console.error('发送验证码失败:', error)
      setStatus('idle')
    }
  }

  React.useEffect(() => {
    if (count === 0 && status === 'countdown') {
      setStatus('idle')
    }
  }, [count, status])

  return (
    <div className={cn('flex justify-between items-center gap-2', className)}>
      {/* @ts-ignore OTP 组件底层类型定义不对 导致上层类型不兼容 所以这里需要保留 */}
      <InputOTP maxLength={4} pattern={REGEXP_ONLY_DIGITS_AND_CHARS} {...props}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <Button
        type='button'
        variant='outline'
        className='whitespace-nowrap w-[110px] h-10 relative overflow-hidden'
        onClick={handleSendCaptcha}
        disabled={status === 'sending' || status === 'success' || status === 'countdown'}
      >
        <AnimatePresence mode='wait'>
          {status === 'idle' && (
            <motion.span
              key='idle'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='flex items-center justify-center'
            >
              发送验证码
            </motion.span>
          )}

          {status === 'sending' && (
            <motion.span
              key='sending'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='flex items-center justify-center'
            >
              <IconLoader2 className='mr-2 h-4 w-4 animate-spin' />
              发送中...
            </motion.span>
          )}

          {status === 'success' && (
            <motion.span
              key='success'
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className='flex items-center justify-center'
            >
              <motion.div initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }}>
                <IconCheck className='h-5 w-5 mr-2 text-green-500' />
              </motion.div>
              已发送
            </motion.span>
          )}

          {status === 'countdown' && (
            <motion.span
              key='countdown'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='flex items-center justify-center'
            >
              {`${count}秒后重发`}
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </div>
  )
}

CaptchaInput.displayName = 'CaptchaInput'
