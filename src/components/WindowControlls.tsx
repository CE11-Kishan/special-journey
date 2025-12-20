import useWindowStore, { WindowKey } from "../store/window";

interface WindowControllsProps {
    target: WindowKey;
}

export default function WindowControlls({ target }: WindowControllsProps) {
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