import { X, Minus, Maximize2 } from "lucide-react";
import useWindowStore, { WindowKey } from "../store/window";

interface WindowControlsProps {
    target: WindowKey;
}

export default function WindowControls({ target }: WindowControlsProps) {
    const { closeWindow } = useWindowStore();

    return (
        <div id="window-controls">
            <div className="close"
                onClick={() => closeWindow(target)}
            >
                <X className="control-icon" size={10} />
            </div>
            <div className="minimize"
            // onClick={closeWindow}
            >
                <Minus className="control-icon" size={10} />
            </div>
            <div className="maximize"
            // onClick={closeWindow}
            >
                <Maximize2 className="control-icon" size={10} />
            </div>
        </div>
    );
}