import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "../test/renderApp";
import { setPhone } from "../test/screen";

const header = () => screen.getByRole("banner");
const bell = () => within(header()).getByRole("button", { name: "الإشعارات" });

describe("top bar tools", () => {
  it("has a general search field in the top bar", async () => {
    const user = userEvent.setup();
    renderApp("/orders");
    const search = within(header()).getByRole("searchbox", { name: "بحث عام" });
    await user.type(search, "طلب 15");
    expect(search).toHaveValue("طلب 15");
  });

  it("opens the notifications panel from the bell and shows it is empty", async () => {
    const user = userEvent.setup();
    renderApp("/orders");
    expect(screen.queryByRole("dialog", { name: "الإشعارات" })).toBeNull();

    await user.click(bell());
    expect(bell()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: "الإشعارات" })).toHaveTextContent(
      "لا توجد إشعارات جديدة.",
    );
  });

  it("closes the notifications panel with the bell, Escape, or a click outside", async () => {
    const user = userEvent.setup();
    renderApp("/orders");
    const panel = () => screen.queryByRole("dialog", { name: "الإشعارات" });

    await user.click(bell());
    await user.click(bell());
    expect(panel()).toBeNull();

    await user.click(bell());
    await user.keyboard("{Escape}");
    expect(panel()).toBeNull();

    await user.click(bell());
    await user.click(screen.getByRole("main"));
    expect(panel()).toBeNull();
  });

  it("on a phone, opens the search from its button and closes it with Escape", async () => {
    setPhone(true);
    const user = userEvent.setup();
    renderApp("/orders");
    const form = within(header()).getByRole("search");
    expect(form).not.toHaveClass("phoneOpen");

    await user.click(within(header()).getByRole("button", { name: "فتح البحث" }));
    expect(form).toHaveClass("phoneOpen");
    expect(within(form).getByRole("searchbox")).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(form).not.toHaveClass("phoneOpen");
  });
});
