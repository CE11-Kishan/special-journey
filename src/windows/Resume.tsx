import { Download, Wind } from "lucide-react";
import WindowWrapper from "../hoc/WindowWrapper";
import { WindowControls } from "../components";
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();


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

            <Document file="files/Kishan_Resume.pdf">
                <Page
                    pageNumber={1}
                    renderTextLayer
                    renderAnnotationLayer
                />
            </Document>
        </>
    );
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;