import { Link } from "react-router-dom";

export default function AuthLinks() {
  return (
    <div className="mt-6 text-center">
      <p className="text-sm text-gray-500">
        New to the platform?{" "}
        <Link
          to="/signup"
          className="font-semibold text-[#00ff41] hover:text-[#39ff6b] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00ff41]/50 rounded px-0.5 transition-colors"
        >
          Request enterprise access
        </Link>
      </p>
    </div>
  );
}
