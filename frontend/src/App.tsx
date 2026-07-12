import { Route, Router } from "@solidjs/router";
import "./App.css";
import HomePage from "./pages/Home";
import DashboardPage from "./pages/admin/Dashboard";
import LoginPage from "./pages/admin/auth/Login";
import AdminGuard from "./components/AdminGuard";
import UsersPage from "./pages/admin/users/Users";
import CategoriesPage from "./pages/admin/categories/Categories";

function App() {
  return (
    <Router>
      <Route path={"/"} component={HomePage} />

      <Route
        path={"/admin"}
        component={() => (
          <AdminGuard>
            <DashboardPage />
          </AdminGuard>
        )}
      />
      <Route path={"/admin/login"} component={LoginPage} />
      <Route
        path={"/admin/user"}
        component={() => (
          <AdminGuard>
            <UsersPage />
          </AdminGuard>
        )}
      />
      <Route
        path={"/admin/category"}
        component={() => (
          <AdminGuard>
            <CategoriesPage />
          </AdminGuard>
        )}
      />
    </Router>
  );
}

export default App;