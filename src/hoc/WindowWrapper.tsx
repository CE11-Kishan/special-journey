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
        const { isOpen, zIndex, isMaximized } = windows[windowKey];
        const ref = useRef<HTMLDivElement>(null);
        const draggableInstanceRef = useRef<Draggable | null>(null);
        const originalPositionRef = useRef<{ x: number; y: number; width: string; height: string; maxWidth: string } | null>(null);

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
            
            const instance = Draggable.create(element, { 
                onPress: () => focusWindow(windowKey),
                enabled: !isMaximized
            })[0];
            
            draggableInstanceRef.current = instance;
            
            return () => instance.kill(); 
        }, [isMaximized]);

        useLayoutEffect(() => {
            const element = ref.current;
            if (!element) return;
            element.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        useGSAP(() => {
            const element = ref.current;
            if (!element || !isOpen) return;

            if (isMaximized) {
                // Store original position and size before maximizing
                if (!originalPositionRef.current) {
                    const rect = element.getBoundingClientRect();
                    const currentX = gsap.getProperty(element, "x") as number || 0;
                    const currentY = gsap.getProperty(element, "y") as number || 0;
                    const computedStyle = getComputedStyle(element);
                    originalPositionRef.current = {
                        x: currentX,
                        y: currentY,
                        width: `${rect.width}px`,
                        height: `${rect.height}px`,
                        maxWidth: computedStyle.maxWidth || "none"
                    };
                }

                // Disable dragging
                if (draggableInstanceRef.current) {
                    draggableInstanceRef.current.disable();
                }

                // Maximize to full viewport - absolutely positioned at top-left (0,0)
                // Override max-width and clear CSS transforms to remove Tailwind classes
                element.style.setProperty("transform", "none", "important");
                element.style.setProperty("max-width", "none", "important");
                
                // Animate to full viewport
                gsap.to(element, {
                    left: 0,
                    top: 0,
                    x: 0,
                    y: 0,
                    width: "100vw",
                    height: "100vh",
                    duration: 0.3,
                    ease: "power2.inOut"
                });
            } else {
                // Restore original position and size
                if (originalPositionRef.current) {
                    // Enable dragging
                    if (draggableInstanceRef.current) {
                        draggableInstanceRef.current.enable();
                    }

                    // Clear important styles first
                    element.style.removeProperty("transform");
                    element.style.removeProperty("left");
                    element.style.removeProperty("top");
                    element.style.removeProperty("max-width");
                    
                    gsap.to(element, {
                        x: originalPositionRef.current.x,
                        y: originalPositionRef.current.y,
                        width: originalPositionRef.current.width,
                        height: originalPositionRef.current.height,
                        maxWidth: originalPositionRef.current.maxWidth,
                        duration: 0.3,
                        ease: "power2.inOut",
                        onComplete: () => {
                            // Clear the stored position after restore
                            originalPositionRef.current = null;
                        }
                    });
                }
            }
        }, [isMaximized, isOpen]);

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