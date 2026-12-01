import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../app/App";
import { setPhone } from "../test/screen";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

const sidebar = () => screen.getByTestId("sidebar");
const toggle = () => screen.getByRole("button", { name: /القائمة/ });

describe("dashboard shell", () => {
  it("opens the orders page from the root address", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("إدارة الطلبات");
  });

  it("shows the page name in the top bar and never inside the page", () => {
    renderAt("/orders");
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("heading", { level: 1 })).toHaveTextContent("إدارة الطلبات");
    expect(within(screen.getByRole("main")).queryByRole("heading")).toBeNull();
    expect(document.title).toBe("إدارة الطلبات | Coco Orders");
  });

  it("lists the orders page in the sidebar and marks it as current", () => {
    renderAt("/orders");
    const link = within(sidebar()).getByRole("link", { name: "إدارة الطلبات" });
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("closes and opens the sidebar from the top bar button", async () => {
    const user = userEvent.setup();
    renderAt("/orders");
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(within(sidebar()).getByText("إدارة الطلبات")).toBeVisible();

    await user.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(within(sidebar()).queryByText("إدارة الطلبات")).toBeNull();
    expect(within(sidebar()).getByRole("link", { name: "إدارة الطلبات" })).toHaveAttribute(
      "title",
      "إدارة الطلبات",
    );

    await user.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(within(sidebar()).getByText("إدارة الطلبات")).toBeVisible();
  });

  it("remembers a closed sidebar on the next visit", async () => {
    const user = userEvent.setup();
    const first = renderAt("/orders");
    await user.click(toggle());
    first.unmount();

    renderAt("/orders");
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });

  it("on a phone, slides the sidebar over the page and closes it after choosing a page", async () => {
    setPhone(true);
    const user = userEvent.setup();
    renderAt("/orders");
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTestId("backdrop")).toBeNull();

    await user.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByTestId("backdrop")).toBeInTheDocument();

    await user.click(within(sidebar()).getByRole("link", { name: "إدارة الطلبات" }));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTestId("backdrop")).toBeNull();
  });

  it("on a phone, closes the sidebar when tapping outside it", async () => {
    setPhone(true);
    const user = userEvent.setup();
    renderAt("/orders");
    await user.click(toggle());
    await user.click(screen.getByTestId("backdrop"));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });

  it("does not remember the phone menu state as a closed sidebar", async () => {
    setPhone(true);
    const user = userEvent.setup();
    renderAt("/orders");
    await user.click(toggle());
    expect(localStorage.getItem("coco.sidebar")).toBeNull();
  });
});
