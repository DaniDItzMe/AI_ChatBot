import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
export default function AiText({ message }) {
  return (
    <div
      className="p-3 bg-body-secondary text-black rounded-4 align-self-start ms-4 text-break aiMessage horizontalScroll"
      style={{ width: "fit-content", maxWidth: "100%" }}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message}</ReactMarkdown>
    </div>
  );
}
