import { test, expect } from '@playwright/test'

test('thêm, hoàn thành và lọc công việc', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()

  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByText('Nộp báo cáo')).not.toBeVisible()
  await page.getByRole('button', { name: 'Đã xong' }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
})

test('tải lại trang vẫn giữ nguyên dữ liệu', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Học CI/CD')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.reload()
  await expect(page.getByText('Học CI/CD')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})