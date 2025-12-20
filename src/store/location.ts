import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "../constants";

const DEFAULT_LOCATION = locations.work;

export interface Location {
    id: number;
    type: string;
    name: string;
    icon: string;
    kind: string;
    children?: LocationChild[];
}

interface LocationChild {
    id: number;
    name: string;
    icon: string;
    kind: string;
    fileType?: string;
    position: string;
    windowPosition?: string;
    children?: LocationChild[];
    imageUrl?: string;
}

interface LocationState {
    activeLocation: Location;
    setActiveLocation: (location: Location) => void;
    resetActiveLocation: () => void;
}


const useLocationStore = create<LocationState>()(
    immer((set) => ({
        activeLocation: DEFAULT_LOCATION,

        setActiveLocation: (location: Location) =>
            set((state) => {
                state.activeLocation = location;
            }),

        resetActiveLocation: () =>
            set((state) => {
                state.activeLocation = DEFAULT_LOCATION;
            }),
    }))
);

export default useLocationStore;