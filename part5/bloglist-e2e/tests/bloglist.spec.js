const { test, expect, beforeEach, describe } = require('@playwright/test')
const { login, createBlog, addUser } = require('./helpers')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    // reset first
    await request.post('/api/testing/reset')
    await page.goto('/')
    await addUser(request, 'Martin Bozhilov', 'martin')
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

    test('a blog can be deleted', async ({ page }) => {
      page.on('dialog', dialog => dialog.accept())

      await createBlog(page, 'Test', 'Martin Bozhilov')
      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'remove' }).click()
      await expect(page.getByText('Test Martin Bozhilov')).not.toBeVisible()
      await expect(page.getByText('Blog removed')).toBeVisible()
    })
  })

  test('a blog can be removed only by the user that added it', async ({page, request}) => {
    await login(page, 'martin', '12345')
    await createBlog(page, 'Test', 'Martin Bozhilov')
    await page.getByRole('button', { name: 'view' }).click()
    // assert remove is visible
    await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

    await page.getByRole('button', { name: 'logout' }).click()
    await addUser(request, 'Martin Bozhilov 2', 'martin2')
    await login(page, 'martin2', '12345')
    await page.getByRole('button', { name: 'view' }).click()
    await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
  })

  test('blogs are ordered by likes', async ({ page }) => {
    const order = ["Test 3", "Test 2", "Test 1"]

    await login(page, 'martin', '12345')
    await createBlog(page, order[2], 'Martin Bozhilov')
    await createBlog(page, order[1], 'Martin Bozhilov')
    await createBlog(page, order[0], 'Martin Bozhilov')

    for (let i = order.length - 1; i >= 0; i--) {
      const blog = page.getByTestId('blog').filter({ hasText: order[i] })
      await blog.getByRole('button', { name: 'view' }).click()

      for (let likes = 0; likes < order.length - i; likes++) {
        await blog.getByRole('button', { name: 'like' }).click()
        await expect(blog.getByText(`likes: ${likes + 1}`)).toBeVisible()
      }
    }

    for (let i = 0; i < order.length; i++) {
      await expect(page.getByTestId('blog').nth(i)).toContainText(order[i])
    }
  })
})