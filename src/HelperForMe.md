Here are the **Playwright&#x20;**`Page`**&#x20;class methods**, grouped by functionality (TypeScript/JavaScript).

### **1. Navigation**

```typescript
page.goto()
page.goBack()
page.goForward()
page.reload()
page.close()
page.url()
page.title()
```

### **2. Locators & Element Selection**

```typescript
page.locator()
page.getByRole()
page.getByText()
page.getByLabel()
page.getByPlaceholder()
page.getByAltText()
page.getByTitle()
page.getByTestId()
page.frameLocator()
page.locator().first()
page.locator().last()
page.locator().nth()
```

### **3. Interaction**

```typescript
page.click()
page.dblclick()
page.tap()
page.fill()
page.type()
page.press()
page.check()
page.uncheck()
page.setInputFiles()
page.selectOption()
page.hover()
page.focus()
page.blur()
page.dragAndDrop()
page.dispatchEvent()
page.addStyleTag()
page.addScriptTag()
```

### **4. Keyboard & Mouse**

```typescript
page.keyboard.press()
page.keyboard.type()
page.keyboard.insertText()
page.keyboard.down()
page.keyboard.up()

page.mouse.click()
page.mouse.dblclick()
page.mouse.move()
page.mouse.down()
page.mouse.up()
page.mouse.wheel()
```

### **5. Screenshots & PDFs**

```typescript
page.screenshot()
page.screenshot({ fullPage: true })
page.pdf()
```

### **6. DOM & Evaluation**

```typescript
page.evaluate()
page.evaluateHandle()
page.locator().evaluate()
page.locator().evaluateAll()
page.content()
page.locator().innerHTML()
page.locator().innerText()
page.locator().textContent()
page.locator().getAttribute()
page.locator().inputValue()
```

### **7. Waiting**

```typescript
page.waitForTimeout()
page.waitForLoadState()
page.waitForURL()
page.waitForSelector()
page.waitForFunction()
page.waitForEvent()
page.waitForRequest()
page.waitForResponse()
page.waitForDownload()
page.waitForPopup()
```

### **8. Network & Requests**

```typescript
page.route()
page.unroute()
page.on()
page.once()
page.request
page.context().request
```

### **9. Cookies, Storage & Context**

```typescript
page.context()
page.context().cookies()
page.context().addCookies()
page.context().clearCookies()
page.context().storageState()
```

### **10. Frames & Windows**

```typescript
page.frames()
page.mainFrame()
page.frame()
page.frameLocator()
page.opener()
page.bringToFront()
page.context().pages()
```

### **11. Dialogs & Downloads**

```typescript
page.on('dialog')
page.on('download')
page.on('filechooser')
page.on('popup')
page.on('console')
page.on('pageerror')
```

### **12. Page Information & State**

```typescript
page.isClosed()
page.isVisible()
page.isEnabled()
page.viewportSize()
page.setViewportSize()
page.emulateMedia()
page.setDefaultTimeout()
page.setDefaultNavigationTimeout()
page.clock()
```

### **13. Accessibility**

```typescript
page.getByRole()
page.accessibility
page.locator().ariaSnapshot()
page.locator().getAttribute('aria-label')
```

### **14. Locator Assertions / Utilities**

```typescript
locator.count()
locator.all()
locator.allTextContents()
locator.allInnerTexts()
locator.isVisible()
locator.isHidden()
locator.isEnabled()
locator.isDisabled()
locator.isChecked()
locator.isEditable()
locator.isFocused()
locator.waitFor()
locator.scrollIntoViewIfNeeded()
locator.boundingBox()
locator.screenshot()
locator.highlight()
locator.and()
locator.or()
locator.filter()
locator.nth()
locator.first()
locator.last()
locator.getAttribute()
locator.evaluate()
locator.evaluateAll()
```

**Important:** This is a practical grouped list, not literally every method in the Playwright API. Some methods above belong to `Locator`, `BrowserContext`, `Keyboard`, or `Mouse`, rather than `Page`.

Official API reference: [Playwright Page](https://playwright.dev/docs/api/class-page?utm_source=chatgpt.com).