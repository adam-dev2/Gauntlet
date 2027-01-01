# Playwright `Page` API — Methods, Inputs, and Examples

This guide covers the commonly used methods on Playwright's `Page` class, with the expected input types and practical examples in **TypeScript**.

> Scope: `Page` methods and the related objects returned by `Page` (such as `page.keyboard`, `page.mouse`, `page.context()`, and `page.locator()`). Methods on `Locator`, `BrowserContext`, `Frame`, `Download`, and other classes are labelled separately. This is a practical reference, not a verbatim dump of every inherited API member.

## Setup

```ts
import { chromium, type Page } from "playwright";

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();

await page.goto("https://example.com");
```

## 1. Navigation and page lifecycle

| Method | Input | What it does |
|---|---|---|
| `page.goto(url, options?)` | URL string; optional `GotoOptions` | Navigate to a URL. |
| `page.goBack(options?)` | Optional `WaitForNavigationOptions` | Navigate back in history. |
| `page.goForward(options?)` | Optional `WaitForNavigationOptions` | Navigate forward in history. |
| `page.reload(options?)` | Optional `ReloadOptions` | Reload the current page. |
| `page.close(options?)` | Optional `{ runBeforeUnload?: boolean }` | Close the page. |
| `page.isClosed()` | No arguments | Return whether the page is closed. |
| `page.bringToFront()` | No arguments | Bring the page's tab to the foreground. |
| `page.url()` | No arguments | Return the current URL. |
| `page.title()` | No arguments | Return the document title. |
| `page.opener()` | No arguments | Return the page that opened this page, if any. |

```ts
await page.goto("https://example.com/products", {
  waitUntil: "domcontentloaded",
  timeout: 30_000,
});

console.log(await page.title());
console.log(page.url());

await page.reload({ waitUntil: "load" });
await page.goBack();
await page.goForward();
```

`goto` options commonly include:
- `waitUntil`: `"load" | "domcontentloaded" | "networkidle" | "commit"`
- `timeout`: milliseconds
- `referer`: referrer URL

Navigation methods return a `Response | null` (or `null` in cases where no response is available).

## 2. Locators and element discovery

A `Locator` describes how to find an element. It does not usually identify the element until an action or assertion runs.

| Method | Input | Example |
|---|---|---|
| `page.locator(selector, options?)` | CSS, text, XPath, or supported selector string | `page.locator("button.save")` |
| `page.getByRole(role, options?)` | ARIA role and optional name/state filters | `page.getByRole("button", { name: "Save" })` |
| `page.getByText(text, options?)` | Text string or regular expression | `page.getByText("Welcome")` |
| `page.getByLabel(text, options?)` | Label text or regex | `page.getByLabel("Email address")` |
| `page.getByPlaceholder(text, options?)` | Placeholder text or regex | `page.getByPlaceholder("Search")` |
| `page.getByAltText(text, options?)` | Image alt text or regex | `page.getByAltText("Company logo")` |
| `page.getByTitle(text, options?)` | Title attribute text or regex | `page.getByTitle("Close")` |
| `page.getByTestId(testId)` | Test ID string | `page.getByTestId("submit-order")` |
| `page.frameLocator(selector)` | iframe selector | `page.frameLocator("iframe#payment")` |

```ts
const saveButton = page.getByRole("button", { name: "Save", exact: true });
const emailInput = page.getByLabel("Email address");
const searchInput = page.getByPlaceholder("Search products");
const productCards = page.locator(".product-card");
```

Common `getByRole` options:
- `name`: accessible name as a string or regular expression
- `exact`: boolean
- `checked`, `disabled`, `expanded`, `includeHidden`, `level`, `pressed`, `selected`: role-specific filters

Common locator selectors:
```ts
page.locator("button");                 // CSS
page.locator("#login");                 // ID
page.locator("[data-testid='login']");  // Attribute
page.locator("text=Sign in");           // Text selector
page.locator("//button");               // XPath
```

## 3. Locator actions (methods on `Locator`)

These are **not direct `Page` methods**. They are called on a locator returned by `page.locator(...)`, `page.getByRole(...)`, and similar methods.

| Method | Input | Example |
|---|---|---|
| `click(options?)` | Optional click options | `await button.click()` |
| `dblclick(options?)` | Optional click options | `await item.dblclick()` |
| `tap(options?)` | Optional tap options | `await button.tap()` |
| `fill(value, options?)` | Input string | `await email.fill("a@example.com")` |
| `clear(options?)` | Optional fill options | `await input.clear()` |
| `type(text, options?)` | Text string and optional typing options | `await input.type("hello")` |
| `press(key, options?)` | Keyboard key string | `await input.press("Enter")` |
| `pressSequentially(text, options?)` | Text string | `await input.pressSequentially("hello")` |
| `check(options?)` | Optional check options | `await checkbox.check()` |
| `uncheck(options?)` | Optional check options | `await checkbox.uncheck()` |
| `setChecked(checked, options?)` | Boolean | `await checkbox.setChecked(true)` |
| `selectOption(values, options?)` | Option value/label/index or array | `await select.selectOption("india")` |
| `setInputFiles(files, options?)` | File path(s), file payload(s), or directory path | `await upload.setInputFiles("report.pdf")` |
| `hover(options?)` | Optional hover options | `await menu.hover()` |
| `focus(options?)` | Optional focus options | `await input.focus()` |
| `blur()` | No arguments | `await input.blur()` |
| `dragTo(target, options?)` | Target `Locator` | `await source.dragTo(target)` |
| `dispatchEvent(type, eventInit?, options?)` | Event name and optional init object | `await button.dispatchEvent("click")` |
| `scrollIntoViewIfNeeded(options?)` | Optional timeout | `await card.scrollIntoViewIfNeeded()` |

Examples:

```ts
await page.getByLabel("Email").fill("adam@example.com");
await page.getByLabel("Password").fill("example-password");
await page.getByRole("button", { name: "Sign in" }).click();

await page.getByRole("checkbox", { name: "Remember me" }).check();

await page.getByLabel("Country").selectOption({ label: "India" });

await page.locator("input[type=file]").setInputFiles("./files/report.pdf");

await page.getByText("Draggable item").dragTo(
  page.getByTestId("drop-zone")
);
```

`selectOption` accepts values such as:
```ts
await select.selectOption("in");                       // option value
await select.selectOption({ label: "India" });         // visible label
await select.selectOption({ index: 2 });               // option index
await select.selectOption(["in", "us"]);               // multiple values
```

`setInputFiles` accepts:
```ts
await upload.setInputFiles("./report.pdf"); // one local file
await upload.setInputFiles(["a.png", "b.png"]); // multiple files
await upload.setInputFiles({
  name: "notes.txt",
  mimeType: "text/plain",
  buffer: Buffer.from("Hello"),
}); // in-memory file
await upload.setInputFiles([]); // clear selected files
```

## 4. Keyboard and mouse

These are objects exposed by `Page`, not methods directly on `Page`.

### `page.keyboard`

| Method | Input | Example |
|---|---|---|
| `press(key)` | Key string, e.g. `"Enter"`, `"Control+A"` | `await page.keyboard.press("Enter")` |
| `type(text, options?)` | Text string | `await page.keyboard.type("Hello")` |
| `insertText(text)` | Text string | `await page.keyboard.insertText("Hello")` |
| `down(key)` | Key string | `await page.keyboard.down("Shift")` |
| `up(key)` | Key string | `await page.keyboard.up("Shift")` |

```ts
await page.keyboard.press("Control+A");
await page.keyboard.type("New text");
await page.keyboard.press("Enter");

await page.keyboard.down("Shift");
await page.keyboard.press("ArrowLeft");
await page.keyboard.up("Shift");
```

### `page.mouse`

| Method | Input | Example |
|---|---|---|
| `click(x, y, options?)` | Numeric viewport coordinates | `await page.mouse.click(300, 200)` |
| `dblclick(x, y, options?)` | Numeric coordinates | `await page.mouse.dblclick(300, 200)` |
| `move(x, y, options?)` | Numeric coordinates | `await page.mouse.move(400, 250)` |
| `down(options?)` | Optional button/click options | `await page.mouse.down()` |
| `up(options?)` | Optional button/click options | `await page.mouse.up()` |
| `wheel(deltaX, deltaY)` | Numeric scroll deltas | `await page.mouse.wheel(0, 500)` |

```ts
await page.mouse.move(300, 200);
await page.mouse.down();
await page.mouse.move(500, 350);
await page.mouse.up();

await page.mouse.wheel(0, 600);
```

Coordinates are relative to the page viewport, in CSS pixels.

## 5. Reading page and element content

### Direct `Page` methods

| Method | Input | Output |
|---|---|---|
| `page.content()` | None | Full HTML document as a string |
| `page.evaluate(pageFunction, arg?)` | Function executed in page context; optional serializable argument | Returned serializable value |
| `page.evaluateHandle(pageFunction, arg?)` | Function and optional argument | `JSHandle` |
| `page.addScriptTag(options?)` | Script URL, path, or content | `ElementHandle` |
| `page.addStyleTag(options?)` | CSS URL, path, or content | `ElementHandle` |

```ts
const html = await page.content();

const heading = await page.evaluate(() => {
  return document.querySelector("h1")?.textContent?.trim() ?? null;
});

const links = await page.evaluate(() => {
  return Array.from(document.querySelectorAll("a")).map((a) => ({
    text: a.textContent?.trim(),
    href: (a as HTMLAnchorElement).href,
  }));
});

await page.addStyleTag({
  content: "body { outline: 3px solid red !important; }",
});
```

### Common `Locator` reading methods

```ts
const text = await page.locator("h1").innerText();
const rawText = await page.locator("h1").textContent();
const html = await page.locator("main").innerHTML();
const value = await page.locator("input").inputValue();
const href = await page.locator("a").getAttribute("href");

const count = await page.locator("button").count();
const allTexts = await page.locator("li").allTextContents();
const allInnerTexts = await page.locator("li").allInnerTexts();
```

Important differences:
- `innerText()` returns rendered text.
- `textContent()` returns DOM text content, including text that may not be visibly rendered.
- `innerHTML()` returns the element's inner HTML.
- `inputValue()` reads the current value of an input, textarea, or select.
- `getAttribute(name)` reads an attribute and returns `string | null`.

## 6. Waiting

| Method | Input | Example |
|---|---|---|
| `page.waitForLoadState(state?, options?)` | Load state: `"load"`, `"domcontentloaded"`, or `"networkidle"` | `await page.waitForLoadState("domcontentloaded")` |
| `page.waitForURL(url, options?)` | URL string, regex, or predicate | `await page.waitForURL("**/dashboard")` |
| `page.waitForSelector(selector, options?)` | Selector and optional state/timeout | `await page.waitForSelector("#ready")` |
| `page.waitForFunction(fn, arg?, options?)` | Browser-side predicate and optional argument | `await page.waitForFunction(() => document.readyState === "complete")` |
| `page.waitForEvent(event, options?)` | Event name and optional predicate/timeout | `await page.waitForEvent("download")` |
| `page.waitForRequest(urlOrPredicate, options?)` | URL or request predicate | `await page.waitForRequest("**/api/items")` |
| `page.waitForResponse(urlOrPredicate, options?)` | URL or response predicate | `await page.waitForResponse("**/api/items")` |
| `page.waitForTimeout(ms)` | Milliseconds | `await page.waitForTimeout(1000)` |

```ts
await page.getByRole("button", { name: "Load data" }).click();

await page.getByText("Results loaded").waitFor({
  state: "visible",
  timeout: 10_000,
});

await page.waitForURL("**/dashboard");
```

Prefer waiting for a meaningful locator, URL, or response over fixed sleeps (`waitForTimeout`).

## 7. Screenshots and PDF

| Method | Input | Example |
|---|---|---|
| `page.screenshot(options?)` | Screenshot options | `await page.screenshot({ path: "page.png" })` |
| `page.pdf(options?)` | PDF options (Chromium) | `await page.pdf({ path: "page.pdf" })` |

```ts
await page.screenshot({
  path: "screenshots/home.png",
  fullPage: true,
  animations: "disabled",
});

await page.pdf({
  path: "output.pdf",
  format: "A4",
  printBackground: true,
});
```

Common screenshot options:
- `path`: output file path
- `fullPage`: capture the full scrollable page
- `type`: `"png" | "jpeg"`
- `quality`: JPEG quality from 0–100
- `clip`: `{ x, y, width, height }`
- `timeout`: milliseconds

Common PDF options:
- `path`: output file path
- `format`: `"A4"`, `"Letter"`, etc.
- `printBackground`: boolean
- `landscape`: boolean
- `margin`: margin object

## 8. Frames, popups, and pages

| Method | Input | Example |
|---|---|---|
| `page.frames()` | None | `const frames = page.frames()` |
| `page.mainFrame()` | None | `const main = page.mainFrame()` |
| `page.frame(options)` | Frame name or URL matcher options | `page.frame({ name: "payment" })` |
| `page.frameLocator(selector)` | iframe selector | `page.frameLocator("#payment-frame")` |
| `page.context()` | None | Get owning `BrowserContext` |
| `page.opener()` | None | Get opener page or `null` |

```ts
const paymentFrame = page.frameLocator("iframe#payment");
await paymentFrame.getByLabel("Card number").fill("4111111111111111");

const popupPromise = page.waitForEvent("popup");
await page.getByRole("link", { name: "Open details" }).click();
const popup = await popupPromise;

console.log(popup.url());
```

For multiple tabs in the same context:
```ts
const pages = page.context().pages();
console.log(`Open tabs: ${pages.length}`);
```

## 9. Events

Use `page.on(event, listener)` to subscribe to events. Use `page.once(...)` for a one-time listener and `page.off(...)` to remove a listener.

```ts
page.on("console", (message) => {
  console.log("Browser console:", message.type(), message.text());
});

page.on("pageerror", (error) => {
  console.error("Page error:", error.message);
});

page.on("requestfailed", (request) => {
  console.log("Request failed:", request.url(), request.failure()?.errorText);
});

page.on("response", (response) => {
  if (response.status() >= 400) {
    console.log("HTTP error:", response.status(), response.url());
  }
});

page.once("dialog", async (dialog) => {
  console.log(dialog.message());
  await dialog.accept();
});
```

Common page events include:
- `"close"`
- `"console"`
- `"crash"`
- `"dialog"`
- `"domcontentloaded"`
- `"download"`
- `"filechooser"`
- `"frameattached"`, `"framedetached"`, `"framenavigated"`
- `"load"`
- `"pageerror"`
- `"popup"`
- `"request"`, `"requestfailed"`, `"requestfinished"`
- `"response"`
- `"websocket"`
- `"worker"`

## 10. Network routing

```ts
await page.route("**/api/users", async (route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify([{ id: 1, name: "Adam" }]),
  });
});

await page.unroute("**/api/users");
```

Common route handler methods:
- `route.continue(options?)`
- `route.abort(errorCode?)`
- `route.fulfill(options?)`
- `route.fallback(options?)`

The pattern passed to `page.route` can be a URL string/glob, regular expression, or URL-matching function. A route handler receives a `Route` object.

## 11. Viewport, media, and timeouts

| Method | Input | Example |
|---|---|---|
| `page.viewportSize()` | None | Returns `{ width, height }` or `null` |
| `page.setViewportSize(size)` | `{ width: number, height: number }` | `await page.setViewportSize({ width: 1440, height: 900 })` |
| `page.emulateMedia(options?)` | Media/color-scheme/reduced-motion options | `await page.emulateMedia({ colorScheme: "dark" })` |
| `page.setDefaultTimeout(timeout)` | Milliseconds | `page.setDefaultTimeout(10_000)` |
| `page.setDefaultNavigationTimeout(timeout)` | Milliseconds | `page.setDefaultNavigationTimeout(30_000)` |
| `page.clock` | Property | Access the page clock API |

```ts
await page.setViewportSize({ width: 1365, height: 768 });
await page.emulateMedia({
  colorScheme: "dark",
  reducedMotion: "reduce",
});

page.setDefaultTimeout(10_000);
page.setDefaultNavigationTimeout(30_000);
```

## 12. Related objects (not `Page` methods)

### `page.context()` — BrowserContext

```ts
const context = page.context();

const cookies = await context.cookies();
await context.addCookies([
  {
    name: "session",
    value: "abc123",
    domain: "example.com",
    path: "/",
  },
]);

await context.clearCookies();
const state = await context.storageState();
```

### `page.locator(...)` — Locator

```ts
const buttons = page.locator("button");

console.log(await buttons.count());
console.log(await buttons.first().isVisible());
console.log(await buttons.last().isEnabled());

const saveButton = buttons.filter({ hasText: "Save" });
await saveButton.waitFor({ state: "visible" });

const box = await saveButton.boundingBox();
const aria = await saveButton.ariaSnapshot();
```

Useful Locator methods:
- Selection/traversal: `first`, `last`, `nth`, `filter`, `and`, `or`, `locator`, `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, `getByTestId`
- Actions: `click`, `dblclick`, `tap`, `fill`, `clear`, `type`, `press`, `pressSequentially`, `check`, `uncheck`, `setChecked`, `selectOption`, `setInputFiles`, `hover`, `focus`, `blur`, `dragTo`, `dispatchEvent`
- Read/state: `count`, `all`, `allTextContents`, `allInnerTexts`, `innerText`, `textContent`, `innerHTML`, `getAttribute`, `inputValue`, `isVisible`, `isHidden`, `isEnabled`, `isDisabled`, `isChecked`, `isEditable`, `isFocused`
- Utilities: `waitFor`, `scrollIntoViewIfNeeded`, `boundingBox`, `screenshot`, `highlight`, `evaluate`, `evaluateAll`, `ariaSnapshot`

## 13. Practical end-to-end example

```ts
import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });

  const page = await context.newPage();

  try {
    await page.goto("https://example.com/login", {
      waitUntil: "domcontentloaded",
    });

    await page.getByLabel("Email").fill("adam@example.com");
    await page.getByLabel("Password").fill("your-password");

    await page.getByRole("button", { name: "Sign in" }).click();

    await page.waitForURL("**/dashboard");

    const heading = await page.getByRole("heading", {
      level: 1,
    }).innerText();

    console.log("Dashboard heading:", heading);

    await page.screenshot({
      path: "dashboard.png",
      fullPage: true,
    });
  } finally {
    await context.close();
    await browser.close();
  }
}

main().catch(console.error);
```

## 14. Input patterns quick reference

| Input type | Typical value |
|---|---|
| URL | `"https://example.com"` |
| Selector | `"button.submit"`, `"#email"`, `"[data-testid='save']"` |
| Text | `"Sign in"` or `/sign in/i` |
| Role | `"button"`, `"link"`, `"textbox"`, `"heading"` |
| Options object | `{ name: "Save", exact: true }` |
| Timeout | `10_000` (milliseconds) |
| Coordinates | `page.mouse.click(250, 400)` |
| Keyboard key | `"Enter"`, `"Escape"`, `"Control+A"` |
| Boolean | `true` / `false` |
| Select option | `"in"` or `{ label: "India" }` |
| File | `"./uploads/report.pdf"` |
| URL matcher | `"**/dashboard"` or `/dashboard/` |
| Browser-side function | `() => document.title` |

## 15. Important usage notes

1. Most Playwright actions are asynchronous. Use `await`.
2. Prefer `getByRole`, `getByLabel`, and test IDs over brittle CSS selectors where possible.
3. Prefer `locator.waitFor()`, `waitForURL()`, and response-based waits over arbitrary sleeps.
4. `page.evaluate()` runs in the browser page, not in the Node.js process. Pass data as arguments rather than expecting Node variables to exist in the page.
5. `page.mouse` uses viewport coordinates. Locator actions are generally more resilient because Playwright resolves the element and performs actionability checks.
6. `page.pdf()` is supported by Chromium; do not assume identical support in Firefox or WebKit.
7. A locator action such as `locator.click()` is not the same as a direct `page.click()` API. Prefer locator-based actions in new code.

## Official documentation

- [Playwright Page API](https://playwright.dev/docs/api/class-page)
- [Playwright Locator API](https://playwright.dev/docs/api/class-locator)
- [Playwright Frame API](https://playwright.dev/docs/api/class-frame)
- [Playwright BrowserContext API](https://playwright.dev/docs/api/class-browsercontext)
- [Playwright Keyboard API](https://playwright.dev/docs/api/class-keyboard)
- [Playwright Mouse API](https://playwright.dev/docs/api/class-mouse)
