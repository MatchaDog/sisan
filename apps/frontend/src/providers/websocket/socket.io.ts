import consola from 'consola'
import { type Observable, ReplaySubject, Subject, fromEvent } from 'rxjs'
import { filter, map, share, takeUntil } from 'rxjs/operators'
import * as io from 'socket.io-client'

export interface ClientOpts extends Partial<io.ManagerOptions & io.SocketOptions> {
  url: string
}

export type Topic = string
export type TopicResult = `${string}/result`

const DEFAULT_OPTS: Partial<ClientOpts> = {
  transports: ['websocket', 'polling'],
  reconnectionDelay: 5 * 1000,
  autoConnect: true,
  retries: 5,
}

export enum ErrorReason {
  NOT_CONNECTED = 'Socket not connected',
  SEND_TIMEOUT = 'Server response timeout',
}

export interface SendEventOpts {
  timeout?: number
  requireAck?: boolean
}

export class SocketClient {
  private logger = consola.withTag('SocketClient')
  private socket: io.Socket
  private destroy$ = new Subject<void>()
  private connectionState$ = new ReplaySubject<boolean>(1)

  static instance: SocketClient

  static getInstance(opts: ClientOpts) {
    if (SocketClient.instance) {
      return SocketClient.instance
    }
    SocketClient.instance = new SocketClient(opts)
    return SocketClient.instance
  }

  private constructor(private opts: ClientOpts) {
    const { url, ...restOpts } = {
      ...DEFAULT_OPTS,
      ...this.opts,
    }
    this.socket = io.io(url, restOpts)
    this.setupCoreListeners()
  }

  private setupCoreListeners() {
    fromEvent(this.socket, 'connect')
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.connectionState$.next(true)
        this.logger.info(`Transport use ${this.socket.io.engine.transport.name}`)
        this.logger.success(`Connected to ${this.opts.url}`)
      })

    fromEvent(this.socket, 'disconnect')
      .pipe(takeUntil(this.destroy$))
      .subscribe((reason: string) => {
        this.connectionState$.next(false)
        this.logger.info(`Disconnected: ${reason}`)
      })

    fromEvent<Error>(this.socket, 'connect_error')
      .pipe(takeUntil(this.destroy$))
      .subscribe((err) => {
        this.logger.error(`Connection error: ${err.message}`)
      })
  }

  get connected$(): Observable<boolean> {
    return this.connectionState$.asObservable()
  }

  on<T>(event: string): Observable<T> {
    return fromEvent<T>(this.socket, event).pipe(takeUntil(this.destroy$), share())
  }

  onWithAck<T>(event: TopicResult): Observable<T> {
    return this.on<T>(event).pipe(
      filter((data) => !!data),
      map((data) => {
        if (typeof data === 'string') {
          try {
            return JSON.parse(data)
          } catch {
            return data
          }
        }
        return data
      }),
    )
  }

  async send<T>(topic: Topic, payload: unknown, opts: SendEventOpts = {}): Promise<T> {
    if (!this.socket.connected) {
      throw new Error(ErrorReason.NOT_CONNECTED)
    }

    if (opts.requireAck || opts.timeout) {
      const timeout = opts.timeout ?? 5000
      return this.socket.timeout(timeout).emitWithAck(topic, payload)
    }

    return new Promise((resolve) => {
      this.socket.emit(topic, payload, resolve)
    })
  }

  disconnect() {
    this.socket.disconnect()
  }

  destroy() {
    this.destroy$.next()
    this.destroy$.complete()
    this.socket.removeAllListeners()
    this.socket.close()
  }
}
