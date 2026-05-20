import type { PlaneBasicData } from "@/features/planes/types";
import type { PlaneDetailedData } from "@/features/planes/types";
import { ERROR } from "@ws/constants";

export type BasicData = PlaneBasicData;

export type DetailsData = PlaneDetailedData;

export type ErrorData = {
  type: typeof ERROR;
  message: string;
}

export type BasicDataHandler = (data: BasicData) => void;

export type DetailsDataHandler = (data: DetailsData) => void;

export type DetailsDataError = (reason: string) => void;

export type OnMessage<T> = (data: T | ErrorData) => void;

export type OnClose = (event: CloseEvent) => void;

export type OnOpen = () => void;

export type OnConnectionStatusChange = (isConnected: boolean) => void;

export type ConnectProps = {
  onBasicData: BasicDataHandler;
  onDetailsData: DetailsDataHandler;
  onDetailsDataError: DetailsDataError;
  onBasicConnectionStatusChange: OnConnectionStatusChange;
  onDetailsConnectionStatusChange: OnConnectionStatusChange;
}

export type ConnectBasicProps = {
  onBasicData: BasicDataHandler;
  onBasicConnectionStatusChange: OnConnectionStatusChange;
}

export type ConnectDetailsProps = {
  onDetailsData: DetailsDataHandler;
  onDetailsDataError: DetailsDataError;
  onDetailsConnectionStatusChange: OnConnectionStatusChange;
}

export type ConnectWSClientParams<T> = {
  url: string;
  onMessage: OnMessage<T>;
  onClose: OnClose;
  onOpen: OnOpen;
} 