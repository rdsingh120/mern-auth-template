import { useEffect } from "react";
import useAuthStore from "./store/auth.store";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import RegisterPage from "./pages/RegisterPage";
import PublicOnlyRoute from "./routes/PublicOnlyRoute";
import AdminPage from "./pages/AdminPage";
import RoleRoute from "./routes/RoleRoute";
import NotFound from "./pages/NotFound";

const App = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const isCheckingAuth = useAuthStore((state) => state.isCheckingAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) return <div>Loading...</div>;

  return (
    <div className="min-h-screen flex justify-center bg-linear-to-br from-gray-900 via-gray-800 to-black">
      <Routes>
        <Route element={<RoleRoute />}>
          <Route path="/" element={<Dashboard />} />
        </Route>

        <Route element={<PublicOnlyRoute />}>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<RoleRoute roles={["admin"]} />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};
export default App;
