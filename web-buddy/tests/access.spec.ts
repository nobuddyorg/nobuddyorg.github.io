import { test, expect } from "@playwright/test";
import { tools } from "../src/app/tools/tools";

// Some hosted apps only let in accounts the owner has enabled. Wherever
// such an app is offered, the page has to say so: an "Open app" button on
// its own would promise something most visitors can't do.
const inviteOnly = tools.filter((tool) => tool.access === "invite");

test("at least one tool is marked invite-only, or this spec checks nothing", () => {
  expect(inviteOnly.length).toBeGreaterThan(0);
});

for (const tool of inviteOnly) {
  test(`${tool.name}: the catalog card says it is invite-only`, async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator(`#${tool.slug}`)).toContainText(/invite only/i);
  });

  test(`${tool.name}: its page says it is invite-only and never that anyone can sign in`, async ({
    page,
  }) => {
    await page.goto(`/tools/${tool.slug}`);
    const main = page.locator("main");

    await expect(main.getByText("Invite only", { exact: true })).toBeVisible();
    await expect(main).toContainText("The hosted app is invite-only");
    await expect(main).not.toContainText(/anyone (can|with)/i);
  });
}

const limited = tools.filter((tool) => tool.access === "limited");

test("at least one tool is marked as limited, or the tests below check nothing", () => {
  expect(limited.length).toBeGreaterThan(0);
});

for (const tool of limited) {
  test(`${tool.name}: the catalog card says that accounts are limited`, async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator(`#${tool.slug}`)).toContainText(/limited accounts/i);
  });

  test(`${tool.name}: its page says that accounts are limited and how to host a copy`, async ({
    page,
  }) => {
    await page.goto(`/tools/${tool.slug}`);
    const main = page.locator("main");

    await expect(main.getByText("Limited accounts", { exact: true })).toBeVisible();
    await main.getByRole("heading", { name: "Good to know" }).click();
    await expect(
      main.getByRole("link", { name: "host your own copy" }),
    ).toHaveAttribute("href", /\/docs\/how-to\/host-your-own\.md$/);
    await expect(main).not.toContainText(/invit/i);
  });
}
