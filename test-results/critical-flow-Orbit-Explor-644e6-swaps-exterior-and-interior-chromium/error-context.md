# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: critical-flow.spec.ts >> Orbit Explorer — critical flow >> mode toggle swaps exterior and interior
- Location: tests/e2e/critical-flow.spec.ts:25:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Enter Station' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Enter Station' }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Enter Station' })

```

```yaml
- button "Exit to Exterior"
- button "Settings"
- strong: "1"
- text: /3 modules ·
- strong: "0"
- text: /3 consoles
- status: Unity (Node 1) Click look · WASD move · ESC release Simulated astronaut activity — not real crew data
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test'
  2   | 
  3   | test.describe('Orbit Explorer — critical flow', () => {
  4   |   test('app loads with a WebGL canvas and no page errors', async ({ page }) => {
  5   |     const errors: string[] = []
  6   |     page.on('pageerror', (e) => errors.push(e.message))
  7   | 
  8   |     await page.goto('/')
  9   |     await expect(page.locator('canvas')).toBeVisible()
  10  | 
  11  |     // The R3F canvas must actually acquire a GL context.
  12  |     const hasWebGL = await page.evaluate(() => {
  13  |       const c = document.querySelector('canvas')
  14  |       if (!c) return false
  15  |       const gl = c.getContext('webgl2') || c.getContext('webgl')
  16  |       return !!gl
  17  |     })
  18  |     expect(hasWebGL).toBe(true)
  19  | 
  20  |     // Give the scene a beat to render before asserting no errors.
  21  |     await page.waitForTimeout(800)
  22  |     expect(errors).toEqual([])
  23  |   })
  24  | 
  25  |   test('mode toggle swaps exterior and interior', async ({ page }) => {
  26  |     page.on('console', (m) => console.log('[PAGE]', m.type(), m.text()))
  27  |     await page.goto('/')
  28  |     await expect(
  29  |       page.getByRole('button', { name: 'Enter Station' }),
  30  |     ).toBeVisible()
  31  | 
  32  |     await page.getByRole('button', { name: 'Enter Station' }).click()
  33  |     await expect(page.getByText('Unity (Node 1)')).toBeVisible()
  34  |     await expect(
  35  |       page.getByRole('button', { name: 'Exit to Exterior' }),
  36  |     ).toBeVisible()
  37  | 
  38  |     await page.getByRole('button', { name: 'Exit to Exterior' }).click()
  39  |     // Prove the mode actually flipped (button label reverts to Enter Station)
  40  |     await expect(
  41  |       page.getByRole('button', { name: 'Enter Station' }),
> 42  |     ).toBeVisible()
      |       ^ Error: expect(locator).toBeVisible() failed
  43  |     // And the interior HUD is gone
  44  |     await expect(page.getByText('Unity (Node 1)')).toBeHidden()
  45  |     // And the exterior hint is back
  46  |     await expect(
  47  |       page.getByText(/Click a station component to inspect/i),
  48  |     ).toBeVisible()
  49  |   })
  50  | 
  51  |   test('settings preference persists across reload', async ({ page }) => {
  52  |     await page.goto('/')
  53  |     await page.getByRole('button', { name: 'Settings' }).click()
  54  | 
  55  |     const reduce = page.getByRole('checkbox', { name: /Reduce motion/i })
  56  |     await expect(reduce).not.toBeChecked()
  57  |     await reduce.check()
  58  | 
  59  |     // Close the modal
  60  |     await page
  61  |       .getByRole('dialog', { name: 'Settings' })
  62  |       .getByRole('button', { name: 'Close' })
  63  |       .click()
  64  | 
  65  |     await page.reload()
  66  | 
  67  |     await page.getByRole('button', { name: 'Settings' }).click()
  68  |     await expect(
  69  |       page.getByRole('checkbox', { name: /Reduce motion/i }),
  70  |     ).toBeChecked()
  71  |   })
  72  | 
  73  |   test('exploration progress persists across reload', async ({ page }) => {
  74  |     await page.goto('/')
  75  | 
  76  |     // Entering the interior marks Unity visited via InteriorInteractions.
  77  |     await page.getByRole('button', { name: 'Enter Station' }).click()
  78  |     await expect(page.locator('.progress-badge')).toContainText(
  79  |       /1\/3 modules/,
  80  |     )
  81  | 
  82  |     await page.reload()
  83  |     await expect(page.locator('.progress-badge')).toContainText(
  84  |       /1\/3 modules/,
  85  |     )
  86  |   })
  87  | 
  88  |   test('NASA Media modal opens and closes with Escape', async ({ page }) => {
  89  |     // Stub the NASA Image Library so the test is deterministic.
  90  |     await page.route('https://images-api.nasa.gov/**', async (route) => {
  91  |       await route.fulfill({
  92  |         status: 200,
  93  |         contentType: 'application/json',
  94  |         body: JSON.stringify({
  95  |           collection: {
  96  |             items: [
  97  |               {
  98  |                 data: [
  99  |                   {
  100 |                     nasa_id: 'test-1',
  101 |                     title: 'Test ISS image',
  102 |                     description: 'stub',
  103 |                     date_created: '2024-01-01',
  104 |                   },
  105 |                 ],
  106 |                 links: [
  107 |                   { href: 'https://example.test/thumb.jpg', rel: 'preview' },
  108 |                 ],
  109 |               },
  110 |             ],
  111 |           },
  112 |         }),
  113 |       })
  114 |     })
  115 | 
  116 |     await page.goto('/')
  117 |     await page.getByRole('button', { name: 'NASA Media' }).click()
  118 |     await expect(
  119 |       page.getByRole('dialog', { name: 'NASA media search' }),
  120 |     ).toBeVisible()
  121 |     await expect(page.getByText('Test ISS image')).toBeVisible()
  122 | 
  123 |     await page.keyboard.press('Escape')
  124 |     await expect(
  125 |       page.getByRole('dialog', { name: 'NASA media search' }),
  126 |     ).toBeHidden()
  127 |   })
  128 | })
  129 | 
```