'use client';

import { Download } from "lucide-react";
import dynamic from "next/dynamic";
import WindowWrapper from "../hoc/WindowWrapper";
import { WindowControls } from "../components";

const PDFViewer = dynamic(
    () => import('./PDFViewer'),
    { ssr: false }
);

const Resume = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target={"resume"} />
                <h2>Kishan_Resume.pdf</h2>

                <a
                    href="files/Kishan_Resume.pdf"
                    className="cursor-pointer"
                    download
                    title="Download resume"
                >
                    <Download className="icon" />
                </a>
            </div>

            <PDFViewer />
        </>
    );
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;