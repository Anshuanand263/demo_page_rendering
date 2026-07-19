import { useEffect, useState } from "react";
import PdfViewer from "./components/PdfViewer";

interface Source {
  pdf: string;
  page: number;
  text: string;
}

interface ApiResponse {
  answer: string;
  sources: Source[];
}

function App() {
  const [data, setData] = useState<ApiResponse | null>(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch("http://127.0.0.1:8000/ask");
      const json = await response.json();
      setData(json);
    }

    fetchData();
  }, []);

  if (!data) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Answer</h1>

      <p>{data.answer}</p>

      <PdfViewer
        pdfUrl={`http://127.0.0.1:8000/pdf/${data.sources[0].pdf}`}
        jumpToPage={data.sources[0].page}
      />
    </div>
  );
}

export default App;