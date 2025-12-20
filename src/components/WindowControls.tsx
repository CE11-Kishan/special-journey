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
            />
            <div className="minimize"
            // onClick={closeWindow}
            />
            <div className="maximize"
            // onClick={closeWindow}
            />
        </div>
    );
}