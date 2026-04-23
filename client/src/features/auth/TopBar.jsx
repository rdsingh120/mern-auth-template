import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import useAuthStore from "../../store/auth.store";

const TopBar = () => {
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
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 flex items-center justify-between">
      <h1 className="text-lg font-semibold text-gray-300">TopBar</h1>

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
  );
};
export default TopBar;
