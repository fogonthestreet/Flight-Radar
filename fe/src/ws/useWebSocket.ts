import { useEffect } from "react";
import type { BasicDataHandler, DetailsDataError, DetailsDataHandler, OnConnectionStatusChange } from "@ws/types";
import { wsService } from "@ws/WsService";

type UseWebSocketParams = {
  onBasicData: BasicDataHandler;
  onDetailsData: DetailsDataHandler;
  onDetailsDataError: DetailsDataError;
  onBasicConnectionStatusChange: OnConnectionStatusChange;
  onDetailsConnectionStatusChange: OnConnectionStatusChange;
};

export function useWebSocket({
  onBasicData,
  onDetailsData,
  onDetailsDataError,
  onBasicConnectionStatusChange,
  onDetailsConnectionStatusChange,
}: UseWebSocketParams) {
  useEffect(() => {
    wsService.connect({
      onBasicData,
      onDetailsData,
      onDetailsDataError,
      onBasicConnectionStatusChange,
      onDetailsConnectionStatusChange,
    });

    return () => {
      wsService.disconnect();
    };
  }, [onBasicData, onDetailsData, onDetailsDataError, onBasicConnectionStatusChange, onDetailsConnectionStatusChange]);

  return {
    sendPlaneDetailsRequest: wsService.sendPlaneDetailsRequest.bind(wsService),
  };
}
