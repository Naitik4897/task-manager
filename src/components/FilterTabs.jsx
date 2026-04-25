// CHANGE: update filters to match your domain statuses
const filters = ["all", "active", "done", "overdue"];

const FilterTabs = ({ active, onChange }) => (
  <div className="flex gap-2 mt-3">
    {filters.map(f => (
      <button
        key={f}
        onClick={() => onChange(f)}
        className={`px-4 py-1 rounded-full text-sm capitalize border ${active === f ? "bg-blue-500 text-white border-blue-500" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"}`}
      >
        {f}
      </button>
    ))}
  </div>
);

export default FilterTabs;