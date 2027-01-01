import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";

// Text and pictures must stay inside the screen on a phone: nothing may
// make the page scroll sideways, stick out of its own box, or break a tool
// name in the middle of a word.
const paths = [
  "/",
  "/about",
  "/this-page-does-not-exist",
  ...tools.filter(hasOwnPage).map((t) => `/tools/${t.slug}`),
];

const widths = [320, 360, 390];

for (const width of widths) {
  test.describe(`at ${width}px wide`, () => {
    test.use({ viewport: { width, height: 800 } });

    for (const path of paths) {
      test(`${path} has no sideways scroll and no clipped or overflowing text`, async ({
        page,
      }) => {
        await page.goto(path);
        // Lazy pictures change the layout as they arrive.
        await page.evaluate(async () => {
          window.scrollTo(0, document.body.scrollHeight);
          await new Promise((resolve) => setTimeout(resolve, 150));
          window.scrollTo(0, 0);
        });
        await page.waitForLoadState("networkidle");

        const problems = await page.evaluate(() => {
          // The width content actually has: the viewport minus the reserved
          // scrollbar gutter, which is what <body> fills.
          const viewport = document.body.getBoundingClientRect().width;
          const found: string[] = [];

          if (document.documentElement.scrollWidth > viewport + 0.5) {
            found.push(
              `page scrolls sideways: ${document.documentElement.scrollWidth}px content in a ${viewport}px wide page`
            );
          }

          // True when the element lives in a box that scrolls sideways on
          // purpose (a command to copy). Such a box is itself checked like
          // everything else; what it holds may be wider than the screen.
          const insideScroller = (el: Element) => {
            for (
              let box = el.parentElement;
              box && box !== document.body;
              box = box.parentElement
            ) {
              if (["auto", "scroll"].includes(getComputedStyle(box).overflowX)) {
                return true;
              }
            }
            return false;
          };

          const describe = (el: Element) =>
            `<${el.tagName.toLowerCase()}> "${(el.textContent ?? "").trim().slice(0, 40)}"`;

          for (const el of document.querySelectorAll<HTMLElement>(
            "body *:not(script):not(style)"
          )) {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (insideScroller(el)) continue;

            // Sticks out past either edge of the screen.
            if (rect.right > viewport + 0.5 || rect.left < -0.5) {
              found.push(`outside the viewport: ${describe(el)}`);
              continue;
            }

            // Text wider than the box that holds it.
            const hasOwnText = [...el.childNodes].some(
              (node) =>
                node.nodeType === Node.TEXT_NODE &&
                (node.textContent ?? "").trim() !== ""
            );
            if (hasOwnText && el.scrollWidth > el.clientWidth + 1) {
              const style = getComputedStyle(el);
              // A box that scrolls sideways on purpose (a command to copy)
              // is allowed to hold content wider than itself.
              const scrolls = ["auto", "scroll"].includes(style.overflowX);
              if (style.display !== "inline" && !scrolls) {
                found.push(`text overflows its box: ${describe(el)}`);
              }
            }
          }
          return found;
        });

        expect(problems).toEqual([]);
      });
    }

    test("tool names only wrap in front of \"Buddy\", never mid-word", async ({
      page,
    }) => {
      await page.goto("/");

      const broken = await page.evaluate(() => {
        const found: string[] = [];
        const breaks = document.querySelectorAll("#tools h3 wbr");
        if (breaks.length === 0) found.push("no tool names found");
        for (const wbr of breaks) {
          // BuddyName renders "<span>stem</span><wbr><span>Buddy</span>". If
          // the stem spans more than one line, the name was broken inside a
          // word.
          const stem = wbr.previousSibling;
          if (!stem) continue;
          const range = document.createRange();
          range.selectNodeContents(stem);
          const lines = new Set(
            [...range.getClientRects()].map((rect) => Math.round(rect.top))
          );
          if (lines.size > 1) found.push(stem.textContent ?? "");
        }
        return found;
      });

      expect(broken).toEqual([]);
    });
  });
}
