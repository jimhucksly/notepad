export interface ServerToClientEvents {
  connected: (id: string) => void;
  yandexdisk: (payload: unknown) => void;
}

export interface ClientToServerEvents {
  yandexdisk: (value: unknown) => void;
}
