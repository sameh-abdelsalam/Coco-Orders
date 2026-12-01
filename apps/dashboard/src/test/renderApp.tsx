import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import indexHtml from "../../index.html?raw";
import { App } from "../app/App";

const startupScript = /<script>([\s\S]*?)<\/script>/.exec(indexHtml)?.[1];
if (!startupScript) throw new Error("index.html has no startup script");

// Runs the real index.html startup script, then the app, the same order as in the browser.
export function renderApp(path: string) {
  new Function(startupScript as string)();
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
