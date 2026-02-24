
class WebSocketService {
  private socket: WebSocket | null = null;

  constructor(private url: string, private onMessage: (data: any) => void) {}

  connect() {
    this.socket = new WebSocket(this.url);

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.onMessage(data);
    };
  }

  disconnect() {
    this.socket?.close();
  }
}

export default WebSocketService;
