import { Logo } from '@/components'
import {
  IconActivity,
  IconApps,
  IconBell,
  IconBook,
  IconHome,
  IconLayoutDashboard,
  IconMail,
  IconMessageCircle,
  IconMusic,
  IconPhotoScan,
  IconSearch,
  IconUser,
  IconUsers,
  IconVideo,
} from '@tabler/icons-react'
import { useRouter } from '@tanstack/react-router'
import { Separator, cn } from '@ui'
import type React from 'react'
import { Header } from './components/header'
import { Grid } from './components/masonic'
import { Navbar } from './components/navbar'
import {
  Sidebar,
  SidebarDivider,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSection,
} from './components/sidebar'

interface SidebarItemConfig {
  label: string
  href: string
  icon: React.ComponentType<{ size?: number | string; className?: string }>
  iconProps?: { size?: number | string; className?: string }
  hotBadge?: boolean
}

interface SidebarElement {
  type: 'section' | 'divider'
  title?: string
  items?: SidebarItemConfig[]
}

const sidebarStructure: SidebarElement[] = [
  {
    type: 'section',
    items: [
      { label: '首页', href: '/ai', icon: IconHome, iconProps: { size: 20 } },
      { label: '探索', href: '/ai/explore', icon: IconSearch, iconProps: { size: 20 } },
      { label: '活动', href: '/ai/activity', icon: IconActivity, iconProps: { size: 20 } },
      { label: '个人主页', href: '/ai/profile', icon: IconUser, iconProps: { size: 20 } },
    ],
  },
  { type: 'divider' },
  {
    type: 'section',
    title: 'AI 创作',
    items: [
      { label: '资产', href: '/ai/assets', icon: IconApps, iconProps: { size: 20 } },
      { label: '图片生成', href: '/ai/image-generation', icon: IconPhotoScan, iconProps: { size: 20 } },
      { label: '智能画布', href: '/ai/smart-canvas', icon: IconLayoutDashboard, iconProps: { size: 20 } },
      { label: '视频生成', href: '/ai/video-generation', icon: IconVideo, iconProps: { size: 20 } },
      { label: '故事创作', href: '/ai/story-creation', icon: IconBook, iconProps: { size: 20 } },
      { label: '音乐生成', href: '/ai/music-generation', icon: IconMusic, iconProps: { size: 20 } },
      { label: '对话型', href: '/ai/dialogue', icon: IconMessageCircle, iconProps: { size: 20 } },
      { label: '动作模拟', href: '/ai/animation-simulation', icon: IconUsers, iconProps: { size: 20 } },
    ],
  },
  { type: 'divider' },
  {
    type: 'section',
    items: [
      { label: '消息中心', href: '/ai/notifications', icon: IconBell, iconProps: { size: 20 }, hotBadge: true },
      { label: '邀请', href: '/ai/invitations', icon: IconMail, iconProps: { size: 20 } },
    ],
  },
]

export const AiHome = () => {
  const router = useRouter()
  const pathname = router.state.location.pathname

  return (
    <SidebarProvider>
      <main className='flex h-screen overflow-hidden max-w-full bg-gray-100'>
        <Sidebar>
          <SidebarHeader className='justify-center'>
            <div className='flex items-center justify-center'>
              <Logo />
            </div>
          </SidebarHeader>
          {sidebarStructure.map((element, index) => {
            if (element.type === 'divider') {
              // biome-ignore lint/suspicious/noArrayIndexKey: no key
              return <SidebarDivider key={`divider-${index}`} />
            }
            if (element.type === 'section') {
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: no key
                <SidebarSection key={`section-${index}`} title={element.title}>
                  {element.items?.map((item) => (
                    <SidebarItem
                      key={item.href}
                      href={item.href}
                      icon={<item.icon size={20} />}
                      hotBadge={item.hotBadge}
                      active={pathname === item.href}
                    >
                      {item.label}
                    </SidebarItem>
                  ))}
                </SidebarSection>
              )
            }
            return null
          })}
        </Sidebar>
        <section className={cn('flex flex-col w-full bg-white', 'border-l-1')}>
          <Header />
          <Separator />
          <Navbar />
          <section className='px-6 space-x-4 overflow-hidden grow rounded-xl'>
            <Grid />
          </section>
        </section>
      </main>
    </SidebarProvider>
  )
}
