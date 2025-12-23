import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  PasswordInput,
  Separator,
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/ui'
import FeishuSvgIcon from '@assets/icons/feishu.svg'
import GithubSvgIcon from '@assets/icons/github.svg'
import WechatSvgIcon from '@assets/icons/wechat.svg'
import { zodResolver } from '@hookform/resolvers/zod'
import { CaptchaInput } from '@ui'
import * as React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const passwordLoginFormSchema = z.object({
  account: z
    .string()
    .min(1, { message: '请输入手机号/邮箱' })
    .refine(
      (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const phoneRegex = /^1[3-9]\d{9}$/
        return emailRegex.test(val) || phoneRegex.test(val)
      },
      { message: '请输入有效的手机号或邮箱' },
    ),
  password: z.string().min(6, { message: '密码至少需要6个字符' }).max(20, { message: '密码不能超过20个字符' }),
})

const captchaFormSchema = z.object({
  account: z
    .string()
    .min(1, { message: '请输入手机号/邮箱' })
    .refine(
      (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const phoneRegex = /^1[3-9]\d{9}$/
        return emailRegex.test(val) || phoneRegex.test(val)
      },
      { message: '请输入有效的手机号或邮箱' },
    ),
  captcha: z.string().length(4, { message: '请输入 4 位验证码' }),
})

const CaptchaLoginForm = () => {
  const form = useForm<z.infer<typeof captchaFormSchema>>({
    mode: 'all',
    resolver: zodResolver(captchaFormSchema),
    defaultValues: {
      account: '',
      captcha: '',
    },
  })
  const handleSubmit = (values: z.infer<typeof captchaFormSchema>) => {
    console.log(values)
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className='space-y-4'>
        <FormField
          control={form.control}
          name='account'
          render={({ field }) => (
            <FormItem>
              <FormLabel>手机号/邮箱</FormLabel>
              <FormControl>
                <Input placeholder='请输入手机号/邮箱' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='captcha'
          render={({ field }) => (
            <FormItem>
              <FormLabel>验证码</FormLabel>
              <FormControl>
                <CaptchaInput
                  onSendCaptcha={() =>
                    new Promise((res) => {
                      return setTimeout(() => {
                        res()
                      }, 3000)
                    })
                  }
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className='w-full' size='lg' type='submit'>
          Sign up &rarr;
        </Button>
        <p className='text-center text-xs text-gray-500'>
          登录或注册即代表同意
          <a href='/user-agreemen' className='mx-1 hover:text-gray-700'>
            用户协议
          </a>
          和
          <a href='/privacy-agreemen' className='mx-1 hover:text-gray-700'>
            隐私协议
          </a>
        </p>
      </form>
    </Form>
  )
}

const PasswordLoginForm = () => {
  const form = useForm<z.infer<typeof passwordLoginFormSchema>>({
    mode: 'all',
    resolver: zodResolver(passwordLoginFormSchema),
    defaultValues: {
      account: '',
      password: '',
    },
  })
  const handleSubmit = (values: z.infer<typeof passwordLoginFormSchema>) => {
    console.log(values)
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className='space-y-4'>
        <FormField
          control={form.control}
          name='account'
          render={({ field }) => (
            <FormItem>
              <FormLabel>手机号/邮箱</FormLabel>
              <FormControl>
                <Input placeholder='请输入手机号/邮箱' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem>
              <FormLabel>密码</FormLabel>
              <FormControl>
                <PasswordInput className='h-[40px]' placeholder='请输入密码' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className='w-full' size='lg' type='submit'>
          Sign up &rarr;
        </Button>
        <p className='text-center text-xs text-gray-500'>
          登录或注册即代表同意
          <a href='/user-agreemen' className='mx-1 hover:text-gray-700'>
            用户协议
          </a>
          和
          <a href='/privacy-agreemen' className='mx-1 hover:text-gray-700'>
            隐私协议
          </a>
        </p>
      </form>
    </Form>
  )
}

export const SignupOrLogin = () => {
  const [type, setType] = React.useState('captcha')

  return (
    <section className='shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black'>
      <h2 className='text-xl font-bold text-neutral-800 dark:text-neutral-200'>欢迎使用 Kreatr</h2>
      <p className='mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300'>创建或登录的 Kreatr 账户</p>
      <Tabs defaultValue='captcha' className='w-full my-4' onValueChange={(val) => setType(val)}>
        <TabsList className='grid w-full grid-cols-2'>
          <TabsTrigger value='captcha'>验证码登录</TabsTrigger>
          <TabsTrigger value='password'>密码登录</TabsTrigger>
        </TabsList>
      </Tabs>
      {type === 'captcha' ? <CaptchaLoginForm /> : <PasswordLoginForm />}

      <Separator className='mt-6 mb-8'>或</Separator>

      <section className='flex gap-x-4 justify-between'>
        <button
          className='group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]'
          type='submit'
        >
          <GithubSvgIcon className='h-4 w-4' />
          <span className='text-sm text-neutral-700 dark:text-neutral-300'>Github</span>
        </button>
        <button
          className='group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]'
          type='submit'
        >
          <FeishuSvgIcon className='h-4 w-4' />
          <span className='text-sm text-neutral-700 dark:text-neutral-300'>飞书</span>
        </button>
        <button
          className='group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]'
          type='submit'
        >
          <WechatSvgIcon className='h-4 w-4' />
          <span className='text-sm text-neutral-700 dark:text-neutral-300'>绿泡泡</span>
        </button>
      </section>
    </section>
  )
}