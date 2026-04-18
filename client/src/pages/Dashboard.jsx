import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/auth.store";
import Button from "../components/Button";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  const logoutUser = useAuthStore((state) => state.logoutUser);
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // store already handled error
    } finally {
      navigate("/login", { replace: true });
    }
  };
  return (
    <div className="min-h-screen flex bg-linear-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="flex-1 p-6 flex flex-col gap-6">
        {/* Topbar */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Dashboard</h1>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-300">{user?.name}</div>

            {/* Logout button */}
            <Button
              text={isLoading ? "Logging out..." : "Logout"}
              onClick={handleLogout}
              disabled={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
