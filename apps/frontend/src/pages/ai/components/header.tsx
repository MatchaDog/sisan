import { PlaceholderInput } from '@/ui'
import { IconLayoutSidebarRightCollapse, IconLayoutSidebarRightExpand } from '@tabler/icons-react'
import * as React from 'react'
import { Points } from './points'
import { useSidebar } from './sidebar'
import { UserDropdown } from './user-dropdown'
const placeholders = [
  "What's the first rule of Fight Club?",
  'Who is Tyler Durden?',
  'Where is Andrew Laeddis Hiding?',
  'Write a Javascript method to reverse a string',
  'How to assemble your own PC?',
]
export const Header = () => {
  const ctx = useSidebar()
  return (
    <header className='flex items-center justify-between min-h-16 px-8'>
      <section className='flex items-center gap-8 flex-grow'>
        <span
          className='cursor-pointer hover:bg-gray-100 text-gray-600 p-1 rounded-sm'
          onClick={() => {
            ctx?.toggleSidebar?.()
          }}
        >
          {ctx.isOpen ? <IconLayoutSidebarRightExpand size={24} /> : <IconLayoutSidebarRightCollapse size={24} />}
        </span>
        <PlaceholderInput placeholders={placeholders} />
      </section>

      <section className='flex items-center gap-8'>
        <Points />
        <UserDropdown />
      </section>
    </header>
  )
}
