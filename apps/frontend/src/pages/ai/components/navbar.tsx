import { getRouteApi, useNavigate, useSearch } from '@tanstack/react-router'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@ui'
import * as React from 'react'

const navItems = [
  { label: '发现', query: 'discover' },
  { label: '风格码', query: 'style-code' },
  { label: '视频', query: 'video' },
  { label: '国风美学', query: 'guofeng' },
  { label: '海报设计', query: 'poster' },
  { label: '动漫游戏', query: 'anime' },
  { label: '未来科幻', query: 'sci-fi' },
  { label: '动物萌宠', query: 'pets' },
  { label: '绘本插画', query: 'illustration' },
  { label: '写实人像', query: 'realism' },
  { label: '产品设计', query: 'product-design' },
  { label: '3D 艺术', query: '3d-art' },
]

export const Navbar = () => {
  const navigate = useNavigate()
  const categoryId = useSearch({
    from: '/ai',
    select: (params) => params.categoryId,
  })
  return (
    <section className='px-8 my-4'>
      <NavigationMenu className='flex'>
        <NavigationMenuList className='gap-2 *:data-[slot=navigation-menu-item]:h-7 **:data-[slot=navigation-menu-link]:py-1 **:data-[slot=navigation-menu-link]:font-medium items-center'>
          {navItems.map((item) => (
            <NavigationMenuItem key={item.query}>
              <NavigationMenuLink asChild data-active={categoryId === item.query}>
                <span
                  className='cursor-pointer'
                  onClick={() => {
                    navigate({
                      to: '/ai',
                      search: { category: item.query },
                    })
                  }}
                >
                  {item.label}
                </span>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </section>
  )
}
