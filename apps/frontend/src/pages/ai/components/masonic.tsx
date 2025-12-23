import { Image } from '@components'
import { useInView, useResponsiveLanes } from '@hooks'
import { IconHeart, IconStar } from '@tabler/icons-react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useVirtualizer } from '@tanstack/react-virtual'
import { Button, cn } from '@ui'
import axios from 'axios'
import * as React from 'react'

const generateFakerData = async () => {
  return (await axios.get('/api/explore-list')).data
}

const getFakeItems = (fakerData: BentoCardProps[], start = 0, end = 32) => {
  const fakeItems = []
  for (let i = start; i < end; i++) {
    fakeItems.push(fakerData[i % fakerData.length])
  }
  return fakeItems
}

interface BentoCardProps extends React.ComponentPropsWithoutRef<'div'> {
  id: string
  stars: number
  shares: number
  previewUrl: string
  author: string
  authorAvatar: string
  title: string
  description: string
}

const BentoCard = ({
  id,
  stars,
  shares,
  previewUrl,
  author,
  authorAvatar,
  title,
  description,
  className,
  ...props
}: BentoCardProps) => (
  <div
    key={id}
    className={cn(
      'group relative col-span-3 flex flex-col overflow-hidden rounded-xl',
      // 保留原有的基础阴影效果，确保卡片有清晰的边界
      'bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05)]',
      // 暗色模式的基础样式
      'transform-gpu dark:bg-background dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]',
      // hover时增强阴影效果
      'transition-all duration-300 hover:[box-shadow:0_0_0_1px_rgba(0,0,0,.05),0_4px_8px_rgba(0,0,0,.1)]',
      'hover:dark:[box-shadow:0_-20px_80px_-20px_#ffffff2f_inset,0_4px_8px_rgba(0,0,0,.2)]',
      className,
    )}
    {...props}
  >
    {/* 图片区域 */}
    <div className='relative'>
      <Image className='w-full h-full border-none' src={previewUrl} alt={title} width={360} height={360} />
    </div>

    <div className='relative h-16 bg-white dark:bg-gray-800 overflow-hidden'>
      {/* 可滑动的内容区域 */}
      <div className='absolute inset-x-0 transform transition-transform duration-300 group-hover:-translate-y-16'>
        {/* 作者信息栏 */}
        <div className='h-16 flex items-center justify-between px-6'>
          <h3 className='text-xl font-semibold text-neutral-700 dark:text-neutral-300'>{author}</h3>
          <div className='flex items-center gap-2'>
            <span className='flex items-center'>
              <IconHeart className='mr-1' /> {stars}
            </span>
            <span className='flex items-center'>
              <IconStar className='mr-1' /> {shares}
            </span>
          </div>
        </div>

        {/* 工具栏 */}
        <div className='h-16 flex items-center px-6'>
          <div className='flex justify-between items-center w-full'>
            <p className='text-sm max-w-lg line-clamp-2 text-gray-700 dark:text-gray-300'>{description}</p>
            <div className='flex gap-2 ml-2 shrink-0'>
              <Button className='bg-blue-500 hover:bg-blue-600 text-white text-sm py-1 px-3'>做同款</Button>
              <Button className='bg-transparent border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm py-1 px-3 hover:bg-gray-100 dark:hover:bg-gray-700'>
                分享
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export const useFakeInfiniteQuery = () => {
  const fetchPage = React.useCallback(async ({ pageParam = 0 }) => {
    const all = await generateFakerData()
    const pageSize = 32
    const start = pageParam * pageSize
    const stop = start + pageSize
    const items = getFakeItems(all, start, stop)
    return { items, nextPage: pageParam + 1, hasMore: stop < all.length }
  }, [])

  return useInfiniteQuery({
    queryKey: ['fake-items'],
    queryFn: fetchPage,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextPage : undefined),
    initialPageParam: 0,
  })
}

interface VirtualMasonryGridProps<T> {
  items: T[]
  estimateHeight?: number
  fetchNextPage?: () => void
  hasNextPage?: boolean
  isFetchingNextPage?: boolean
  renderItem: (item: T, index: number) => React.ReactNode
}

const gap = 16

function VirtualMasonryGrid<T>({
  items,
  estimateHeight = 300,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
  renderItem,
}: VirtualMasonryGridProps<T>) {
  const parentRef = React.useRef<HTMLDivElement>(null)

  const numberOfLanes = useResponsiveLanes(null, 3)
  const laneWidthPercent = 100 / numberOfLanes

  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateHeight,
    overscan: 5,
    lanes: numberOfLanes,
    gap: 8,
  })

  const [ref, inView] = useInView<HTMLDivElement>()

  React.useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage && fetchNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  const rows = rowVirtualizer.getVirtualItems()
  return (
    <div ref={parentRef} className='overflow-y-auto h-screen' style={{ width: '100%', height: '100%' }}>
      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          width: '100%',
          position: 'relative',
          margin: 0,
        }}
      >
        {rows.map((virtualRow) => (
          <div
            key={virtualRow.index}
            data-index={virtualRow.index}
            ref={rowVirtualizer.measureElement}
            style={{
              position: 'absolute',
              top: 0,
              left: `calc(${virtualRow.lane * laneWidthPercent}%)`,
              width: `calc(${laneWidthPercent}% - ${gap}px)`,
              marginLeft: `${gap / 2}px`,
              marginRight: `${gap / 2}px`,
              transform: `translateY(${virtualRow.start}px)`,
              boxSizing: 'border-box',
            }}
          >
            {renderItem(items[virtualRow.index], virtualRow.index)}
          </div>
        ))}
      </div>
      {hasNextPage && !isFetchingNextPage && (
        <div ref={ref} className='h-1'>
          loading
        </div>
      )}
    </div>
  )
}

export const Grid = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useFakeInfiniteQuery()

  return (
    <VirtualMasonryGrid
      items={data?.pages.flatMap((p) => p.items) ?? []}
      estimateHeight={280}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      renderItem={(item, i) => <BentoCard key={i} {...item} />}
    />
  )
}
