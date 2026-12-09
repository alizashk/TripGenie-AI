import { createContext, useContext, useState, type ReactNode } from "react";
import { initialTrip, type Trip } from "@/lib/travel";
interface TravelState {
  trip: Trip;
  setTrip: (trip: Trip) => void;
  saved: Trip[];
  saveTrip: () => void;
  removeTrip: (id: string) => void;
  checked: string[];
  toggleItem: (item: string) => void;
}
const Context = createContext<TravelState | null>(null);
export function TravelProvider({ children }: { children: ReactNode }) {
  const [trip, setTrip] = useState(initialTrip);
  const [saved, setSaved] = useState<Trip[]>([]);
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <Context.Provider
      value={{
        trip,
        setTrip: (value) => {
          setTrip(value);
          setChecked([]);
        },
        saved,
        saveTrip: () =>
          setSaved((prev) => (prev.some((t) => t.id === trip.id) ? prev : [...prev, trip])),
        removeTrip: (id) => setSaved((prev) => prev.filter((t) => t.id !== id)),
        checked,
        toggleItem: (item) =>
          setChecked((prev) =>
            prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
          ),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useTravel() {
  const value = useContext(Context);
  if (!value) throw new Error("Travel provider is required");
  return value;
}
