import type React from 'react'
import type { ReactNode } from 'react'
import { cn } from '../utils'

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode
  showRadialGradient?: boolean
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <main>
      <div
        className={cn(
          'transition-bg relative flex h-[100vh] flex-col items-center justify-center bg-zinc-50 text-slate-950 dark:bg-zinc-900',
          className,
        )}
        {...props}
      >
        <div
          className='absolute inset-0 overflow-hidden z-0 pointer-events-none'
          style={
            {
              '--aurora':
                'repeating-linear-gradient(100deg, rgb(66, 133, 244) 0px, rgba(127, 104, 253, 1) 9%, rgb(217, 101, 112) 20%, rgb(217, 101, 112) 24%, rgb(154, 104, 211) 35%, rgb(66, 133, 244) 44%, rgba(127, 104, 253, 1) 50%, rgb(217, 101, 112) 56%, rgb(255, 255, 255) 75%, rgb(255, 255, 255) 100%)',
              '--dark-gradient':
                'repeating-linear-gradient(100deg,#000_0%,#000_7%,transparent_10%,transparent_12%,#000_16%)',
              '--white-gradient':
                'repeating-linear-gradient(100deg,#fff_0%,#fff_7%,transparent_10%,transparent_12%,#fff_16%)',

              // "--blue": "rgb(66, 133, 244)",
              // "--purple": "rgba(127, 104, 253, 1)",
              // "--pink": "rgb(217, 101, 112)",
              // "--violet": "rgb(154, 104, 211)",
              '--blue': 'rgb(179, 206, 251)',
              '--purple': 'rgba(204, 195, 254, 1)',
              '--pink': 'rgb(247, 224, 226)',
              '--violet': 'rgb(235, 225, 246)',
              '--white': '#fff',
              '--black': '#000',
              '--transparent': 'transparent',
            } as React.CSSProperties
          }
        >
          <div
            className={cn(
              `after:animate-aurora pointer-events-none absolute -inset-[10px] [background-image:var(--white-gradient),var(--aurora)] [background-size:300%,_200%] [background-position:50%_50%,50%_50%] opacity-50 blur-[10px] invert filter will-change-transform [--aurora:repeating-linear-gradient(100deg,var(--blue)_0px,var(--purple)_9%,var(--pink)_20%,var(--pink)_24%,var(--violet)_35%,var(--blue)_44%,var(--purple)_50%,var(--pink)_56%,var(--white)_75%,var(--white)_100%)] [--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)] [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] after:[background-size:200%,_100%] after:[background-attachment:fixed] after:mix-blend-difference after:content-[""] dark:[background-image:var(--dark-gradient),var(--aurora)] dark:invert-0 after:dark:[background-image:var(--dark-gradient),var(--aurora)]`,
              showRadialGradient && '[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,var(--transparent)_70%)]',
            )}
          />
        </div>
        {children}
      </div>
    </main>
  )
}
