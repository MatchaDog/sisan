import { Link } from '@components'
import { cn } from '@ui'
import { useAtom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import * as React from 'react'

export interface SidebarProps {
  children?: React.ReactNode
  className?: string
}

export interface SidebarSectionProps {
  children?: React.ReactNode
  className?: string
  title?: string
}

export interface SidebarItemProps {
  icon?: React.ReactNode
  href?: string
  active?: boolean
  hotBadge?: boolean
  onClick?: () => void
  children?: React.ReactNode
  className?: string
}

export interface SidebarProviderProps {
  isOpen?: boolean
  toggleSidebar?: () => void
  children?: React.ReactNode
}

export const SidebarContext = React.createContext<SidebarProviderProps | null>(null)
const sidebarIsOpenAtom = atomWithStorage('sidebarIsOpenAtom', true)
export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, toggleSidebar] = useAtom(sidebarIsOpenAtom)
  return (
    <SidebarContext.Provider
      value={{
        isOpen,
        toggleSidebar: () => {
          toggleSidebar(!isOpen)
        },
      }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

export const useSidebar = () => {
  const ctx = React.use(SidebarContext)
  if (!ctx) {
    throw new Error('useSidebar should be used within SidebarProvider')
  }
  return ctx
}

export function Sidebar({ children, className }: SidebarProps) {
  const ctx = useSidebar()

  return (
    <aside
      className={cn(
        'flex flex-col bg-white w-20 text-gray-700',
        // 'shadow-lg rounded-xl',
        'bg-gradient-to-b from-gray-50 via-indigo-50 to-pink-50',
        className,
        ctx.isOpen ? 'w-84' : 'w-20',
      )}
    >
      {children}
    </aside>
  )
}

export function SidebarHeader({ children, className }: SidebarProps) {
  const ctx = useSidebar()
  return <div className={cn(ctx.isOpen ? 'px-6' : '', 'flex items-center py-4', className)}>{children}</div>
}

export function SidebarSection({ children, title, className }: SidebarSectionProps) {
  const ctx = useSidebar()
  return (
    <div className={cn('flex flex-col py-2', className)}>
      {ctx.isOpen && title && (
        <h3 className='text-xs font-medium text-neutral-400 ml-3 px-6 mb-2 uppercase tracking-wider'>{title}</h3>
      )}
      <div className='flex flex-col gap-1'>{children}</div>
    </div>
  )
}

export function SidebarItem({ children, icon, href, active, hotBadge, onClick, className }: SidebarItemProps) {
  const ctx = useSidebar()

  const Component = href ? Link : 'button'
  const isButton = Component === 'button'

  return (
    <Component
      to={href as string}
      onClick={onClick}
      type={isButton ? 'button' : undefined}
      className={cn(
        ctx.isOpen ? 'gap-3  px-6' : 'mx-auto justify-center',
        'flex items-center text-sm group relative py-2.5',
        'transition-all duration-200 ease-in-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-primary/80 rounded-md mx-3',
        active
          ? 'bg-white text-primary font-semibold shadow-xs'
          : 'text-gray-600 hover:translate-x-1 hover:text-gray-900',
        'active:scale-[0.98]',
        className,
      )}
    >
      {icon && <span className={cn('transition-colors', active ? 'text-primary' : '')}>{icon}</span>}
      {ctx.isOpen && (
        <span className={cn('flex-grow text-sm whitespace-nowrap', active ? 'text-primary' : '')}>{children}</span>
      )}
      {hotBadge && (
        <span className='absolute right-3 top-1/2 -translate-y-1/2 flex h-2 w-2'>
          <span className='relative inline-flex rounded-full h-2 w-2 bg-orange-500'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75' />
          </span>
        </span>
      )}
    </Component>
  )
}

export function SidebarDivider() {
  return <div className='h-px bg-neutral-200 my-2' />
}
