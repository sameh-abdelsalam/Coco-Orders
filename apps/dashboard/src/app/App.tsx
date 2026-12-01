import { Navigate, Route, Routes } from "react-router";
import { Shell } from "../shell/Shell";
import { pages } from "./pages";

export function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        {pages.map((page) => (
          <Route key={page.path} path={page.path} element={page.element} />
        ))}
      </Route>
      <Route path="*" element={<Navigate to={pages[0].path} replace />} />
    </Routes>
  );
}
