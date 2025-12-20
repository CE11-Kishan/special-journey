import { Search } from "lucide-react";
import { WindowControls } from "../components";
import WindowWrapper from "../hoc/WindowWrapper";
import useLocationStore from "../store/location";
import { locations } from "../constants";
import { clsx } from "clsx";
import useWindowStore from "../store/window";

const Finder = () => {
    const { openWindow } = useWindowStore();
    const { activeLocation, setActiveLocation } = useLocationStore();

    const renderList = (name: string, items: any[]) => (
        <div>
            <h3>{name}</h3>
            <ul>
                {items.map((item) => (
                    <li
                        key={item.id}
                        onClick={() => setActiveLocation(item)}
                        className={clsx(
                            item.id === activeLocation?.id ? "active" : "not-active"
                        )}
                    >
                        <img
                            src={item.icon}
                            alt={item.name}
                            className="w-4"
                        />
                        <p className="text-sm font-medium truncate">
                            {item.name}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );

    const openItem = (item: any) => {
        if(item.kind === "folder") {
            return setActiveLocation(item);
        }  
        
        if(item.fileType === 'pdf'){
            return openWindow("resume");
        }

        if(["fig", "url"].includes(item.fileType) && item.href){
            window.open(item.href, "_blank");
        }

        openWindow(`${item.fileType}${item.kind}` as any, item)
    }

    return (
        <>
            <div id="window-header">
                <WindowControls target="finder" />
                <Search className="icon" />
            </div>

            <div className="bg-white flex h-full">
                <div className="sidebar">
                    {renderList("Favourites", Object.values(locations))}
                    {renderList("Work", Object.values(locations.work.children))}
                </div>

                <ul className="content">
                    {activeLocation.children?.map((item) => (
                        <li
                            key={item.id}
                            className={item.position}
                            onClick={() => openItem(item)}
                        >
                            <img
                                src={item.icon}
                                alt={item.name}
                            />
                            <p className="text-sm font-medium truncate">
                                {item.name}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;