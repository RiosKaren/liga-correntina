import { expect, test } from '@playwright/test'

test('la portada muestra los 8 equipos', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('list', { name: 'Equipos' }).getByRole('listitem')).toHaveCount(8)
})


test('HU-1 cada partido se ve en una tarjeta con su resultado', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('article')).toHaveCount(12)
  await expect(page.getByRole('article', { name: 'Partido 1', exact: true })).toContainText('Ganó Camba Cuá FC')
})
