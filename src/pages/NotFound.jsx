import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center">
    <h1 className="text-6xl font-bold text-gray-300">404</h1>
    <p className="text-gray-500 mt-2 mb-4">Page not found</p>
    <Link to="/" className="text-blue-500 hover:underline">Go home</Link>
  </div>
);

export default NotFound;