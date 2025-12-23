import {
  IconAdjustmentsHorizontal,
  IconChartBar,
  IconChartPie,
  IconCursorText,
  IconDeviceMobile,
  IconFingerprint,
  IconGlobe,
  IconMoodSmile,
  IconServer,
  IconSun,
  IconUsers,
} from '@tabler/icons-react'
import type * as React from 'react'

import MediaImage from '@assets/media.svg'
import WorkingImage from '@assets/working.svg'

export interface BenefitItem {
  title: string
  desc: string
  icon: React.ReactElement
}

export const benefitOne = {
  title: 'Highlight your benefits',
  desc: 'You can use this space to highlight your first benefit or a feature of your product. It can also contain an image or Illustration like in the example along with some bullet points.',
  image: <MediaImage />,
  bullets: [
    {
      title: 'Understand your customers',
      desc: 'Then explain the first point breifly in one or two lines.',
      icon: <IconUsers />,
    },
    {
      title: 'Improve acquisition',
      desc: 'Here you can add the next benefit point.',
      icon: <IconChartBar />,
    },
    {
      title: 'Drive customer retention',
      desc: 'This will be your last bullet point in this section.',
      icon: <IconGlobe />,
    },
  ],
}

export const benefitTwo = {
  title: 'Offer more benefits here',
  desc: 'You can use this same layout with a flip image to highlight your rest of the benefits of your product. It can also contain an image or Illustration as above section along with some bullet points.',
  image: <WorkingImage />,
  bullets: [
    {
      title: 'Mobile Responsive Template',
      desc: 'Nextly is designed as a mobile first responsive template.',
      icon: <IconDeviceMobile />,
    },
    {
      title: 'Powered by Next.js & TailwindCSS',
      desc: 'This template is powered by latest technologies and tools.',
      icon: <IconAdjustmentsHorizontal />,
    },
    {
      title: 'Dark & Light Mode',
      desc: 'Nextly comes with a zero-config light & dark mode. ',
      icon: <IconSun />,
    },
  ],
}
