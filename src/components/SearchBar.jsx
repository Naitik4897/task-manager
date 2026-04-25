import { forwardRef } from "react";

// forwardRef so parent can focus this input using useRef
// CHANGE: placeholder text to match your domain
const SearchBar = forwardRef(({ value, onChange }, ref) => (
  <input
    ref={ref}
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder="Search tasks..."
    className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
  />
));

export default SearchBar;