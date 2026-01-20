export default function TabButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium ${
        active ? "bg-blue-600 text-white" : "bg-white text-gray-600 border"
      }`}
    >
      {label}
    </button>
  );
}
