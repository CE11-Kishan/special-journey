'use client';

import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const PDFViewer = () => {
    return (
        <Document file="files/Kishan_Resume.pdf">
            <Page
                pageNumber={1}
                renderTextLayer
                renderAnnotationLayer
            />
        </Document>
    );
};

export default PDFViewer;

