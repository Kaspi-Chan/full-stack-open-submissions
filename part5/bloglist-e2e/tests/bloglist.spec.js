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
    await page.getByRole('link', { name: 'login' }).click()
    await expect(page.getByRole('form')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await login(page, 'martin', '12345')
      // assert
      await expect(page.getByText('Martin Bozhilov')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await login(page, 'martinn', '12345')
      // assert
      await expect(page.getByText('Martin Bozhilov')).not.toBeVisible()
      await expect(page.getByLabel('username')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await login(page, 'martin', '12345')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Test', 'Martin Bozhilov')
    })

    test('a blog can be liked', async ({ page }) => {
      const blog = await createBlog(page, 'Test 2', 'Martin Bozhilov')
      await blog.click()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes: 1')).toBeVisible();
    })

    test('a blog can be deleted', async ({ page }) => {
      page.on('dialog', dialog => dialog.accept())

      const blog = await createBlog(page, 'Test', 'Martin Bozhilov')
      await blog.click()
      await page.getByRole('button', { name: 'remove' }).click()
      await expect(page.getByText('Test Martin Bozhilov')).not.toBeVisible()
      await expect(page.getByText('Blog removed')).toBeVisible()
    })
  })

  test('a blog can be removed only by the user that added it', async ({page, request}) => {
    await login(page, 'martin', '12345')
    const blog = await createBlog(page, 'Test', 'Martin Bozhilov')
    await blog.click()
    await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

    await page.getByRole('button', { name: 'logout' }).click()
    await addUser(request, 'Martin Bozhilov 2', 'martin2')
    await login(page, 'martin2', '12345')

    await blog.click()
    await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
  })

  test('blogs are ordered by likes', async ({ page }) => {
    const order = ["Test 3", "Test 2", "Test 1"]

    await login(page, 'martin', '12345')

    for (let i = order.length - 1; i >= 0; i--) {
      const blog = await createBlog(page, order[i], 'Martin Bozhilov')
      await blog.click()

      for (let likes = 0; likes < order.length - i; likes++) {
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText(`likes: ${likes + 1}`)).toBeVisible()
      }
    }

    await page.goto('/')
    for (let i = 0; i < order.length; i++) {
      await expect(page.getByTestId('blog').nth(i)).toContainText(order[i])
    }
  })
})