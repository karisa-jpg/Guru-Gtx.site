
export const DERIV_WS_URL = 'wss://ws.derivws.com/websockets/v3';
export const DEFAULT_APP_ID = process.env.NEXT_PUBLIC_DERIV_APP_ID || '1089';

class DerivAPI {
  private socket: WebSocket | null = null;
  private appId: string;
  private messageCallbacks: Map<string, (data: any) => void> = new Map();

  constructor(appId: string = DEFAULT_APP_ID) {
    this.appId = appId;
  }

  public connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      const url = `${DERIV_WS_URL}?app_id=${this.appId}`;
      this.socket = new WebSocket(url);

      this.socket.onopen = () => {
        console.log('Connected to Deriv WS');
        // Start heartbeat
        this.startKeepAlive();
        resolve();
      };

      this.socket.onerror = (error) => {
        console.error('Deriv WS Error:', error);
        reject(error);
      };

      this.socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        const msgType = data.msg_type;
        if (this.messageCallbacks.has(msgType)) {
          this.messageCallbacks.get(msgType)!(data);
        }
      };

      this.socket.onclose = () => {
        console.log('Deriv WS Closed');
      };
    });
  }

  public send(request: any): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(request));
    } else {
      console.error('Socket not open');
    }
  }

  public onMessage(msgType: string, callback: (data: any) => void): void {
    this.messageCallbacks.set(msgType, callback);
  }

  private startKeepAlive() {
    setInterval(() => {
      if (this.socket?.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify({ ping: 1 }));
      }
    }, 30000);
  }

  public disconnect(): void {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }
}

export const derivApi = new DerivAPI();
