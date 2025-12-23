import type * as React from 'react'

const Container: React.FC<
  React.PropsWithChildren<{
    className?: string
  }>
> = (props) => {
  return (
    <div className={`container p-8 mx-auto xl:px-0 ${props.className ? props.className : ''}`}>{props.children}</div>
  )
}

export default Container
