import { X, Minus, Maximize2 } from "lucide-react";
import useWindowStore, { WindowKey } from "../store/window";
import gsap from "gsap";

interface WindowControlsProps {
    target: WindowKey;
}

export default function WindowControls({ target }: WindowControlsProps) {
    const { closeWindow, toggleMaximize } = useWindowStore();

    const handleClose = () => {
        const windowElement = document.querySelector(`[data-window-key="${target}"]`) as HTMLElement;
        const dockElement = document.querySelector('#dock') as HTMLElement;

        if (!windowElement || !dockElement) {
            closeWindow(target);
            return;
        }

        // Get current window position and size
        const windowRect = windowElement.getBoundingClientRect();
        const dockRect = dockElement.getBoundingClientRect();

        // Calculate dock center position (absolute)
        const dockCenterX = dockRect.left + dockRect.width / 2;
        const dockCenterY = dockRect.top + dockRect.height / 2;

        // Calculate window center position (absolute)
        const windowCenterX = windowRect.left + windowRect.width / 2;
        const windowCenterY = windowRect.top + windowRect.height / 2;

        // Get current GSAP x/y values (relative to original position)
        const currentX = gsap.getProperty(windowElement, "x") as number || 0;
        const currentY = gsap.getProperty(windowElement, "y") as number || 0;

        // Calculate the target x/y relative to original position
        // We need to account for the current position and add the delta
        const deltaX = dockCenterX - windowCenterX;
        const deltaY = dockCenterY - windowCenterY;
        const targetX = currentX + deltaX;
        const targetY = currentY + deltaY;

        // Animate toward dock center with scale down
        gsap.to(windowElement, {
            x: targetX,
            y: targetY,
            scale: 0.1,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
            onComplete: () => {
                // Reset transform before closing
                gsap.set(windowElement, { clearProps: "all" });
                closeWindow(target);
            }
        });
    };

    return (
        <div id="window-controls">
            <div className="close"
                onClick={handleClose}
            >
                <X className="control-icon" size={10} />
            </div>
            <div className="minimize"
                onClick={handleClose}
            >
                <Minus className="control-icon" size={10} />
            </div>
            <div className="maximize"
                onClick={() => toggleMaximize(target)}
            >
                <Maximize2 className="control-icon" size={10} />
            </div>
        </div>
    );
}