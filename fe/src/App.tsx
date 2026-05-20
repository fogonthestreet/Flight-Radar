import { MapView } from "@/features/map/MapView";
import { usePlanes } from "@features/planes/usePlanes";
import { useWebSocket } from "@ws/useWebSocket";
import {
  WS_MESSAGE_TYPE_PLANE_DETAILS,
  WS_MESSAGE_TYPE_PLANES_BASIC,
} from "@/ws/constants";
import { usePlanesStore } from "@features/planes/store";
import { SelectedPlaneView } from "@features/selectedPlane/SelectedPlaneView";
import { useSelectedPlaneStore } from "@features/selectedPlane/store";
import style from "@/App.module.css";
import { useCallback, useState } from "react";
import type {
  BasicDataHandler,
  DetailsDataError,
  DetailsDataHandler,
} from "@ws/types";
import { Popup } from "@components/Popup/Popup";
import { Veil } from "@components/Veil/Veil";

function App() {
  const [basicSocketConnected, setBasicSocketConnected] =
    useState<boolean>(false);
  const [detailsSocketConnected, setDetailsSocketConnected] =
    useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isDetailsOpen, setIsDetailsOpen] = useState<boolean>(false);
  const [isDetailsConnectedOpen, setIsDetailsConnectedOpen] =
    useState<boolean>(false);
  const planes = usePlanes();
  const { setPlanes } = usePlanesStore();
  const { selectedPlane, setSelectedPlane } = useSelectedPlaneStore();

  const onBasicData: BasicDataHandler = useCallback(
    (data) => {
      if (data.type === WS_MESSAGE_TYPE_PLANES_BASIC) {
        setPlanes(data.data);
      }
    },
    [setPlanes],
  );

  const onDetailsData: DetailsDataHandler = useCallback(
    (data) => {
      if (data.type === WS_MESSAGE_TYPE_PLANE_DETAILS) {
        setSelectedPlane(data.data);
      }
    },
    [setSelectedPlane],
  );

  const onDetailsDataError: DetailsDataError = useCallback(
    (reason) => {
      setErrorMessage(reason);
      setIsDetailsOpen(false);
      setSelectedPlane(null);
    },
    [setSelectedPlane],
  );

  const onBasicConnectionStatusChange = useCallback((isConnected: boolean) => {
    setBasicSocketConnected(isConnected);
  }, []);

  const onDetailsConnectionStatusChange = useCallback(
    (isConnected: boolean) => {
      if (isConnected) {
        setIsDetailsConnectedOpen(false);
      }

      setDetailsSocketConnected(isConnected);
    },
    [],
  );

  const { sendPlaneDetailsRequest } = useWebSocket({
    onBasicData,
    onDetailsData,
    onDetailsDataError,
    onBasicConnectionStatusChange,
    onDetailsConnectionStatusChange,
  });

  const onSelectObject = useCallback(
    (id: string) => {
      if (!detailsSocketConnected) {
        setIsDetailsConnectedOpen(true);
      } else if (id === selectedPlane?.id) {
        setIsDetailsOpen((prev) => !prev);
        return;
      } else {
        sendPlaneDetailsRequest(id);
        setIsDetailsOpen(true);
      }
    },
    [selectedPlane?.id, sendPlaneDetailsRequest, detailsSocketConnected],
  );

  const onCloseDetails = () => {
    setIsDetailsOpen(false);
  };

  return (
    <div className={style.app}>
      <Veil
        active={!basicSocketConnected}
        text="Connecting to planes data server..."
      >
        <MapView objectsForRender={[planes]} onSelectObject={onSelectObject} />
      </Veil>
      <SelectedPlaneView
        onClose={onCloseDetails}
        isDetailsOpen={isDetailsOpen}
      />
      <Popup
        isOpen={!!errorMessage}
        message={errorMessage}
        buttonText="OK"
        onClose={() => setErrorMessage("")}
      />
      <Popup
        isOpen={isDetailsConnectedOpen}
        message="Connecting to planes details server..."
        buttonText="OK"
        onClose={() => setIsDetailsConnectedOpen(false)}
      />
    </div>
  );
}

export default App;
