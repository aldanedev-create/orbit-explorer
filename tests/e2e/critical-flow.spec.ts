import { test, expect } from '@playwright/test'

test.describe('Orbit Explorer — critical flow', () => {
  test('app loads with a WebGL canvas and no page errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))

    await page.goto('/')
    await expect(page.locator('canvas')).toBeVisible()

    // The R3F canvas must actually acquire a GL context.
    const hasWebGL = await page.evaluate(() => {
      const c = document.querySelector('canvas')
      if (!c) return false
      const gl = c.getContext('webgl2') || c.getContext('webgl')
      return !!gl
    })
    expect(hasWebGL).toBe(true)

    // Give the scene a beat to render before asserting no errors.
    await page.waitForTimeout(800)
    expect(errors).toEqual([])
  })

  test('mode toggle swaps exterior and interior', async ({ page }) => {
    page.on('console', (m) => console.log('[PAGE]', m.type(), m.text()))
    await page.goto('/')
    await expect(
      page.getByRole('button', { name: 'Enter Station' }),
    ).toBeVisible()

    await page.getByRole('button', { name: 'Enter Station' }).click()
    await expect(page.getByText('Unity (Node 1)')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Exit to Exterior' }),
    ).toBeVisible()

    await page.getByRole('button', { name: 'Exit to Exterior' }).click()
    // Prove the mode actually flipped (button label reverts to Enter Station)
    await expect(
      page.getByRole('button', { name: 'Enter Station' }),
    ).toBeVisible()
    // And the interior HUD is gone
    await expect(page.getByText('Unity (Node 1)')).toBeHidden()
    // And the exterior hint is back
    await expect(
      page.getByText(/Click a station component to inspect/i),
    ).toBeVisible()
  })

  test('settings preference persists across reload', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Settings' }).click()

    const reduce = page.getByRole('checkbox', { name: /Reduce motion/i })
    await expect(reduce).not.toBeChecked()
    await reduce.check()

    // Close the modal
    await page
      .getByRole('dialog', { name: 'Settings' })
      .getByRole('button', { name: 'Close' })
      .click()

    await page.reload()

    await page.getByRole('button', { name: 'Settings' }).click()
    await expect(
      page.getByRole('checkbox', { name: /Reduce motion/i }),
    ).toBeChecked()
  })

  test('exploration progress persists across reload', async ({ page }) => {
    await page.goto('/')

    // Entering the interior marks Unity visited via InteriorInteractions.
    await page.getByRole('button', { name: 'Enter Station' }).click()
    await expect(page.locator('.progress-badge')).toContainText(
      /1\/3 modules/,
    )

    await page.reload()
    await expect(page.locator('.progress-badge')).toContainText(
      /1\/3 modules/,
    )
  })

  test('NASA Media modal opens and closes with Escape', async ({ page }) => {
    // Stub the NASA Image Library so the test is deterministic.
    await page.route('https://images-api.nasa.gov/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          collection: {
            items: [
              {
                data: [
                  {
                    nasa_id: 'test-1',
                    title: 'Test ISS image',
                    description: 'stub',
                    date_created: '2024-01-01',
                  },
                ],
                links: [
                  { href: 'https://example.test/thumb.jpg', rel: 'preview' },
                ],
              },
            ],
          },
        }),
      })
    })

    await page.goto('/')
    await page.getByRole('button', { name: 'NASA Media' }).click()
    await expect(
      page.getByRole('dialog', { name: 'NASA media search' }),
    ).toBeVisible()
    await expect(page.getByText('Test ISS image')).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(
      page.getByRole('dialog', { name: 'NASA media search' }),
    ).toBeHidden()
  })
})
