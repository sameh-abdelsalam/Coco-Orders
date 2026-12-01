import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import { setPhone } from "./screen";

afterEach(() => {
  cleanup();
  localStorage.clear();
  setPhone(false);
});
