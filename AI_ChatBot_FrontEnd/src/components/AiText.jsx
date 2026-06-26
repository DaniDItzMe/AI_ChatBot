export default function AiText({ message }) {
  return (
    <div
      className="p-3 bg-body-secondary text-black rounded-4 align-self-start ms-4 text-break aiMessage"
      style={{ width: "fit-content", maxWidth: "40%" }}
    >
      <span>{message}</span>
    </div>
  );
}
