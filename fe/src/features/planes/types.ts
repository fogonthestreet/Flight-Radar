export type PlaneBasic = {
  id: string;
  latitude: number;
  longitude: number;
  altitude: number;
  color: string;
}

export type PlaneBasicData = {
  type: string;
  data: Array<PlaneBasic>;
}

export type PlaneDetailed = {
  id: string;
  model: string;
  airline: string;
  flightNumber: string;
  registration: string;
  latitude: number;
  longitude: number;
  altitude: number;
  speed: number;
  heading: number;
  verticalSpeed: number;
  origin: {
    airport: string;
    city: string
  };
  destination: {
    airport: string;
    city: string
  };
  flightDuration: number;
  estimatedArrival: number;
  numberOfPassengers: number;
  maxPassengers: number;
  status: "departed" | "enroute" | "cruising" | "landing";
  color: string;
};

export type PlaneDetailedData = {
  type: string;
  data: PlaneDetailed;
}

export type PlanesState = {
  planes: Array<PlaneBasic>;
  setPlanes: (planes: PlaneBasic[]) => void;
};
