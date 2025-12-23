import { Logo } from '@/components'
import { AuroraBackground } from '@/ui'
import * as React from 'react'
import { LoginForm } from '../components/auth/login-form'

export const Login = () => {
  return (
    <AuroraBackground>
      <section className='relative z-1 w-full h-full flex flex-col'>
        <header className='h-20 w-full flex items-center justify-start px-8'>
          <Logo />
        </header>
        <section className='grow flex justify-center items-center'>
          <LoginForm />
        </section>
      </section>
    </AuroraBackground>
  )
}
