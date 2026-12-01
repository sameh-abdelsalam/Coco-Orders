import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "../../test/renderApp";

const toolbar = () =>
  within(screen.getByRole("main")).getByRole("toolbar", { name: "أدوات الطلبات" });

describe("orders page toolbar", () => {
  it("has its own search field, separate from the general search", async () => {
    const user = userEvent.setup();
    renderApp("/orders");
    const pageSearch = within(toolbar()).getByRole("searchbox", { name: "بحث في الطلبات" });
    await user.type(pageSearch, "1024");
    expect(pageSearch).toHaveValue("1024");
    expect(screen.getByRole("searchbox", { name: "بحث عام" })).toHaveValue("");
  });

  it("has export and import icon buttons and an add order button", () => {
    renderApp("/orders");
    expect(within(toolbar()).getByRole("button", { name: "تصدير الطلبات" })).toBeInTheDocument();
    expect(within(toolbar()).getByRole("button", { name: "استيراد الطلبات" })).toBeInTheDocument();
    expect(within(toolbar()).getByRole("button", { name: "إضافة طلب" })).toBeInTheDocument();
  });
});
