import * as React from 'react'
import { SocketClient } from './socket.io'

export const socketClient = SocketClient.getInstance({
  url: 'http://192.168.11.127:9090',
  transports: ['websocket'],
})

export const useSocket = () => {
  const [isConnected, setIsConnected] = React.useState(false)

  React.useEffect(() => {
    socketClient.connected$.subscribe(setIsConnected)
  }, [])

  return {
    isConnected,
  }
}
