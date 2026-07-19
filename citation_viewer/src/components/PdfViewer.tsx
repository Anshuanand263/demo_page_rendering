import { useEffect, useRef } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";

GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

interface Props {
    pdfUrl: string;
    jumpToPage: number;
}

export default function PdfViewer({
    pdfUrl,
    jumpToPage,
}: Props) {
    const viewerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const loadPdf = async () => {
            if (!viewerRef.current) return;

            viewerRef.current.innerHTML = "";

            const pdf = await getDocument({
                url: pdfUrl,
            }).promise;

            const pageElements: HTMLDivElement[] = [];

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);

                const viewport = page.getViewport({
                    scale: 1.5,
                });

                const pageContainer = document.createElement("div");
                pageContainer.style.marginBottom = "20px";

                const canvas = document.createElement("canvas");

                canvas.width = viewport.width;
                canvas.height = viewport.height;

                pageContainer.appendChild(canvas);

                viewerRef.current.appendChild(pageContainer);

                pageElements.push(pageContainer);

                const context = canvas.getContext("2d");

                if (!context) continue;

                await page.render({
                    canvas,
                    canvasContext: context,
                    viewport,
                }).promise;
            }

            const target = pageElements[jumpToPage - 1];

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        };

        loadPdf();
    }, [pdfUrl, jumpToPage]);

    return (
        <div
            ref={viewerRef}
            style={{
                height: "800px",
                overflowY: "scroll",
                border: "1px solid #ccc",
            }}
        />
    );
}