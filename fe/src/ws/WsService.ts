import { WsClient } from "@ws/WsClient";
import { WS_BASIC_URL, WS_DETAILS_URL } from "@/config";
import type { BasicData, ConnectBasicProps, ConnectDetailsProps, ConnectProps, DetailsData, OnClose, OnMessage, OnOpen } from "@ws/types";
import { isErrorDetailsData, isErrorBasicData } from "@ws/guards";
import { INVALID_PLANE_ID_CLOSE_CODE, SUBSCRIBE } from "@ws/constants";

class WsService {
  private basicClient = new WsClient<BasicData>();
  private detailsClient = new WsClient<DetailsData>();

  connectBasic({ onBasicData, onBasicConnectionStatusChange }: ConnectBasicProps) {
    const onMessage: OnMessage<BasicData> = (data) => {
      if (isErrorBasicData(data)) {
        console.error(data.message);
        return;
      }

      onBasicData(data);
    };

    const onClose: OnClose = (e: CloseEvent) => {
      onBasicConnectionStatusChange(false)
      console.error(e);
    }

    const onOpen: OnOpen = () => {
      onBasicConnectionStatusChange(true);
    }

    this.basicClient.connect({
      url: WS_BASIC_URL,
      onMessage,
      onClose,
      onOpen,
    });
  }

  connectDetails({ onDetailsData, onDetailsDataError, onDetailsConnectionStatusChange }: ConnectDetailsProps) {
    const onMessage: OnMessage<DetailsData> = (data) => {
      if (isErrorDetailsData(data)) {
        onDetailsDataError(data.message);
        console.error(data.message);

        return;
      }

      onDetailsData(data);
    }

    const onClose: OnClose = (e: CloseEvent) => {
      if (e.code === INVALID_PLANE_ID_CLOSE_CODE) {
        // I think in this case it is better to create
        // new connection in order to let user continue
        // to use appication without refreshing page.
        this.connectDetails({ onDetailsData, onDetailsDataError, onDetailsConnectionStatusChange });
      }

      onDetailsConnectionStatusChange(false);
      console.error(e);
    }

    const onOpen: OnOpen = () => {
      onDetailsConnectionStatusChange(true);
    }

    this.detailsClient.connect({
      url: WS_DETAILS_URL,
      onMessage,
      onClose,
      onOpen,
    });
  }

  connect({ onBasicData, onDetailsData, onDetailsDataError, onBasicConnectionStatusChange, onDetailsConnectionStatusChange }: ConnectProps) {
    this.connectBasic({ onBasicData, onBasicConnectionStatusChange });
    this.connectDetails({ onDetailsData, onDetailsDataError, onDetailsConnectionStatusChange });
  }

  sendPlaneDetailsRequest(planeId: string) {
    this.detailsClient.send({
      type: SUBSCRIBE,
      planeId,
    });
  }

  disconnect() {
    this.basicClient.close();
    this.detailsClient.close();
  }
}

export const wsService = new WsService();
