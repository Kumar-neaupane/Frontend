import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Navbar() {
      const navigate = useNavigate();

      const logout = () => {
            localStorage.removeItem("accessToken");
            navigate("/login");
      };

      return (
            <nav className="border-b border-slate-200/70 bg-white/90 shadow-sm backdrop-blur">
                  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
                        <div className="space-y-0.5">
                              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Dashboard</h2>
                        </div>
                        <Button
                              onClick={logout}
                              variant="outline"
                              className="border-slate-300 text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                              Logout
                        </Button>
                  </div>
            </nav>
      );
}