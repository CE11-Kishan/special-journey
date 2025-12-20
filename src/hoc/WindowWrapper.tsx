'use client';

import { useLayoutEffect, useRef, useEffect, useState } from "react";
import useWindowStore, { WindowKey } from "../store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/dist/Draggable";

export default function WindowWrapper(
    Component: React.ComponentType<any>,
    windowKey: WindowKey
) {
    const Wrapped = (props: any) => {
        const { focusWindow, windows } = useWindowStore();
        const { isOpen, zIndex } = windows[windowKey];
        const ref = useRef<HTMLDivElement>(null);

        useGSAP(() => {
                const element = ref.current;
                if (!element || !isOpen) return;

                element.style.display = "block";

                gsap.fromTo(element,
                    { scale: 0.8, opacity: 0, y: 40 },
                    { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
                );
        }, [isOpen]);

        useGSAP(() => {
                const element = ref.current;
                if (!element) return;
            const [ instance ] = Draggable.create(element, { onPress: () => focusWindow(windowKey) });
            return () => instance.kill(); 
        }, []);

        useLayoutEffect(() => {
            const element = ref.current;
            if (!element) return;
            element.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        return (
            <section
                id={windowKey}
                ref={ref}
                style={{ zIndex }}
                data-window-key={windowKey}
                className="absolute"
            >
                <Component {...props} />
            </section>
        );
    }

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;
    return Wrapped;
}