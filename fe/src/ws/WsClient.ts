import type { ConnectWSClientParams } from "@ws/types";

export class WsClient<T> {
  private ws?: WebSocket;

  connect({ url, onMessage, onClose, onOpen }: ConnectWSClientParams<T>) {
    this.close();

    this.ws = new WebSocket(url);

    this.ws.onmessage = (e) => {
      try {
        onMessage(JSON.parse(e.data));
      } catch {
        console.error("Failed to parse WS message:", e.data);
      }
    };

    this.ws.onopen = onOpen

    this.ws.onclose = (event: CloseEvent) => {
      this.ws = undefined;
      onClose(event);
    };
  }

  send(data: unknown) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error("WS is not open, message dropped.");
      return;
    }

    this.ws.send(JSON.stringify(data));
  }

  close() {
    if (!this.ws) return;
    this.ws.close();
    this.ws = undefined;
  }
}
