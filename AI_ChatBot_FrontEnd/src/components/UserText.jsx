export default function UserText({ message }) {
  return (
    <div
      className="p-3 bg-black text-white rounded-4 align-self-end me-4 text-break userMessage"
      style={{ width: "fit-content", maxWidth: "40%" }}
    >
      <span>{message}</span>
    </div>
  );
}
