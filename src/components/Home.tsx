'use client';

import clsx from "clsx";
import { locations } from "../constants"
import useWindowStore from "../store/window";
import useLocationStore, { Location } from "../store/location";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/dist/Draggable";
gsap.registerPlugin(Draggable);

const projects = locations.work?.children || [];

export default function Home() {
    const { setActiveLocation } = useLocationStore();
    const { openWindow } = useWindowStore();

    const handleOpenProjectFinder = (project: Location) => {
        setActiveLocation(project);
        openWindow("finder");
    }
    useGSAP(() => {
        Draggable.create(".folder");
    }, []);

    return (
        <section id="home">
            <ul>
                {projects.map((project) => (
                    <li
                        key={project.id}
                        className={clsx("group folder", project.windowPosition)}
                        onDoubleClick={() => handleOpenProjectFinder(project as any)}
                    >
                        <img src="/images/folder.png" alt={project.name} />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}