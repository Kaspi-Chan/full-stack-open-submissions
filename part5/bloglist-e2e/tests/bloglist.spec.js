const { test, expect, beforeEach, describe } = require('@playwright/test')
const { login, createBlog } = require('./helpers')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    // reset first
    await request.post('/api/testing/reset')
    await page.goto('/')
    await request.post('/api/users', {
      data: {
        name: 'Martin Bozhilov',
        username: 'martin',
        password: '12345'
      }
    })
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByRole('form')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await login(page, 'martin', '12345')
      // assert
      await expect(page.getByText('Martin Bozhilov').filter({ has: page.getByRole('button') })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await login(page, 'martinn', '12345')
      // assert
      await expect(page.getByText('Martin Bozhilov').filter({ has: page.getByRole('button') })).not.toBeVisible()
      await expect(page.getByLabel('username')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await login(page, 'martin', '12345')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Test', 'Martin Bozhilov')
      await expect(page.getByText('Test Martin Bozhilov')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Test 2', 'Martin Bozhilov')
      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes: 1')).toBeVisible();
    })
  })
})