import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "../test/renderApp";
import { setDarkDevice } from "../test/screen";

const theme = () => document.documentElement.dataset.theme;
const header = () => screen.getByRole("banner");

describe("light and dark switch", () => {
  it("starts light on a light device and dark on a dark device", () => {
    const first = renderApp("/orders");
    expect(theme()).toBe("light");
    first.unmount();

    setDarkDevice(true);
    renderApp("/orders");
    expect(theme()).toBe("dark");
  });

  it("switches between light and dark from the top bar", async () => {
    const user = userEvent.setup();
    renderApp("/orders");

    await user.click(within(header()).getByRole("button", { name: "الوضع الداكن" }));
    expect(theme()).toBe("dark");

    await user.click(within(header()).getByRole("button", { name: "الوضع الفاتح" }));
    expect(theme()).toBe("light");
  });

  it("remembers the chosen look on the next visit, over the device setting", async () => {
    const user = userEvent.setup();
    const first = renderApp("/orders");
    await user.click(within(header()).getByRole("button", { name: "الوضع الداكن" }));
    first.unmount();
    delete document.documentElement.dataset.theme;

    renderApp("/orders");
    expect(theme()).toBe("dark");
    expect(within(header()).getByRole("button", { name: "الوضع الفاتح" })).toBeInTheDocument();
  });
});
