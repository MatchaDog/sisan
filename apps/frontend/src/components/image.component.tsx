import { cn } from '@ui'
import * as React from 'react'

type ImageProps = {
  src: string
  alt: string
  width?: number | `${number}` | undefined
  height?: number | `${number}` | undefined
  containerClassName?: string
  className?: string
  loading?: 'lazy' | 'eager'
  objectFit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
  objectPosition?: string
  onLoad?: () => void
  onError?: () => void
  style?: React.CSSProperties
}

type ImageSkeletonProps = {
  width?: number | `${number}` | undefined
  height?: number | `${number}` | undefined
}

function formatDimension(entry: number | `${number}` | undefined, fallback?: number) {
  if (!entry) return fallback || 0
  if (typeof entry === 'string') return Number.parseInt(entry)
  return entry
}

const toBase64 = (str: string) =>
  typeof window === 'undefined' ? Buffer.from(str).toString('base64') : window.btoa(str)

export const Image: React.FC<ImageProps> = ({
  src,
  alt,
  width,
  height,
  containerClassName = '',
  className = '',
  loading = 'lazy',
  objectFit = 'cover',
  objectPosition,
  onLoad,
  onError,
  style = {},
  ...rest
}) => {
  const [isLoading, setIsLoading] = React.useState(true)
  const [isError, setIsError] = React.useState(false)

  // 格式化宽度和高度
  const formattedWidth = formatDimension(width, 400)
  const formattedHeight = formatDimension(height, 300)

  // 处理图片加载完成事件
  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setIsLoading(false)
    onLoad?.()
  }

  // 处理图片加载错误
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setIsLoading(false)
    setIsError(true)
    onError?.()
  }

  // 生成骨架屏的内联样式
  const skeletonSvg = ImageSkeleton({
    width: formattedWidth,
    height: formattedHeight,
  })

  const skeletonBackground = `url("data:image/svg+xml;base64,${toBase64(skeletonSvg)}")`

  return (
    <div
      className={cn(`relative overflow-hidden ${containerClassName}`)}
      style={{
        width: formattedWidth ? `${formattedWidth}px` : '100%',
        height: formattedHeight ? `${formattedHeight}px` : 'auto',
        background: isLoading ? skeletonBackground : 'transparent',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {!isError && (
        <img
          src={src}
          width={formattedWidth || undefined}
          height={formattedHeight || undefined}
          loading={loading}
          onLoad={handleLoad}
          onError={handleError}
          className={cn([
            'w-full h-full block transition-opacity duration-200 object-cover object center',
            isLoading ? 'opacity-0' : 'opacity-100',
            className,
          ])}
          {...rest}
          alt={alt || ''}
        />
      )}

      {isError && (
        <div className='w-full h-full flex items-center justify-center bg-gray-100 text-gray-500 text-sm'>
          图片加载失败
        </div>
      )}
    </div>
  )
}

export const ImageSkeleton = ({ width: propsWidth, height: propsHeight }: ImageSkeletonProps): string => {
  const width = formatDimension(propsWidth, 400)
  const height = formatDimension(propsHeight, 300)

  return `
<svg
  width="${width}"
  height="${height}"
  viewBox="0 0 ${width} ${height}"
  preserveAspectRatio="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="skeleton-gradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0e0e0" />
      <stop offset="40%" stop-color="#f5f5f5" />
      <stop offset="100%" stop-color="#e0e0e0" />
    </linearGradient>

    <mask id="mask">
      <rect width="${width}" height="${height}" fill="url(#animated-gradient)" />
    </mask>

    <linearGradient id="animated-gradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="white" stop-opacity="0" />
      <stop offset="50%" stop-color="white" stop-opacity="0.6" />
      <stop offset="100%" stop-color="white" stop-opacity="0" />
      <animateTransform
        attributeName="gradientTransform"
        type="translate"
        from="-1 -1"
        to="1 1"
        dur="1.5s"
        repeatCount="indefinite"
      />
    </linearGradient>
  </defs>

  <rect
    x="0"
    y="0"
    width="${width}"
    height="${height}"
    fill="url(#skeleton-gradient)"
    mask="url(#mask)"
    rx="8"
    ry="8"
  />
</svg>
`
}
