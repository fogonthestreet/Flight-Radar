import { useSelectedPlaneStore } from "@features/selectedPlane/store";
import style from "@features/selectedPlane/SelectedPlaneView.module.css";
import { Slider } from "@components/Slider/Slider";

type SelectedPlaneViewProps = {
  isDetailsOpen: boolean;
  onClose: () => void;
};

export function SelectedPlaneView({
  isDetailsOpen,
  onClose,
}: SelectedPlaneViewProps) {
  const { selectedPlane } = useSelectedPlaneStore();

  const isOpen = isDetailsOpen && !!selectedPlane;

  const arrivalDate = selectedPlane?.estimatedArrival
    ? new Date(selectedPlane.estimatedArrival)
    : null;

  return (
    <Slider isOpen={isOpen} onClose={onClose}>
      {selectedPlane && (
        <div>
          <div className={style.header}>
            <div>
              <h2>Selected Plane Details</h2>

              <p className={style.name}>
                <span
                  className={style.circle}
                  style={{ backgroundColor: selectedPlane.color }}
                />
                {selectedPlane.id}
              </p>
            </div>
          </div>

          <p>Airline: {selectedPlane.airline}</p>
          <p>Model: {selectedPlane.model}</p>
          <p>Flight Number: {selectedPlane.flightNumber}</p>
          <p>Registration: {selectedPlane.registration}</p>

          <p>Status: {selectedPlane.status}</p>

          <p>Latitude: {selectedPlane.latitude}</p>
          <p>Longitude: {selectedPlane.longitude}</p>

          <p>Altitude: {selectedPlane.altitude} m</p>
          <p>Speed: {selectedPlane.speed} m/s</p>
          <p>Heading: {selectedPlane.heading} &deg;</p>
          <p>Vertical Speed: {selectedPlane.verticalSpeed}</p>

          <p>
            Origin: {selectedPlane.origin.airport} ({selectedPlane.origin.city})
          </p>

          <p>
            Destination: {selectedPlane.destination.airport} (
            {selectedPlane.destination.city})
          </p>

          <p>Flight Duration: {selectedPlane.flightDuration} min</p>
          <p>
            Estimated Arrival:{" "}
            {arrivalDate ? arrivalDate.toLocaleString() : "—"}
          </p>

          <p>
            Passengers: {selectedPlane.numberOfPassengers} /{" "}
            {selectedPlane.maxPassengers}
          </p>
        </div>
      )}
    </Slider>
  );
}
