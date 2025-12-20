import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from '../constants';

export type WindowKey = keyof typeof WINDOW_CONFIG;

export interface WindowState {
    isOpen: boolean;
    zIndex: number;
    data: any;
    isMaximized: boolean;
}

export type WindowsMap = Record<WindowKey, WindowState>;

interface WindowStore {
    windows: WindowsMap;
    nextZIndex: number;

    openWindow: (windowKey: WindowKey, data?: any) => void;
    closeWindow: (windowKey: WindowKey) => void;
    focusWindow: (windowKey: WindowKey) => void;
    toggleMaximize: (windowKey: WindowKey) => void;
}


const useWindowStore = create<WindowStore>()(
    immer((set) => ({
        windows: WINDOW_CONFIG as WindowsMap,
        nextZIndex: INITIAL_Z_INDEX,

        openWindow: (windowKey, data = null) =>
            set((state) => {
                const window = state.windows[windowKey];
                if(!window) return;
                window.isOpen = true;
                window.zIndex = state.nextZIndex;
                window.data = data ?? window.data;
                state.nextZIndex += 1;
            }),

            closeWindow: (windowKey) =>
            set((state) => {
                const window = state.windows[windowKey];
                if(!window) return;
                window.isOpen = false;
                window.zIndex = INITIAL_Z_INDEX;
                window.data = null;
                window.isMaximized = false;
            }),
            
        focusWindow: (windowKey) =>
            set((state) => {
                const window = state.windows[windowKey];
                window.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),

        toggleMaximize: (windowKey) =>
            set((state) => {
                const window = state.windows[windowKey];
                if(!window) return;
                window.isMaximized = !window.isMaximized;
                window.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),
    }))
);

export default useWindowStore;
