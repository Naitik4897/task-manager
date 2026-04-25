// CHANGE: add more color options as needed
const colorMap = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  yellow: "bg-yellow-50 text-yellow-700",
  red: "bg-red-50 text-red-700",
};

// CHANGE: add icon prop if needed
const MetricCard = ({ label, value, color }) => (
  <div className={`${colorMap[color]} rounded-lg p-4`}>
    <p className="text-sm">{label}</p>
    <p className="text-3xl font-bold mt-1">{value}</p>
  </div>
);

export default MetricCard;