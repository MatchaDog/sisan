import { AnimatedGradientText, Separator } from '@/ui'
import * as React from 'react'

export const Points = () => {
  return (
    <AnimatedGradientText
      className='flex items-center border-1 rounded-2xl h-8 px-4'
      colorFrom='rgba(127, 104, 253, 1)'
      colorTo='rgb(217, 101, 112)'
    >
      99
      <Separator orientation='vertical' className='mx-2' />
      开会员得积分
    </AnimatedGradientText>
  )
}
