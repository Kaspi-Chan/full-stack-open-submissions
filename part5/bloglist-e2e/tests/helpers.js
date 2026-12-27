import { expect } from "@playwright/test"

const login = async (page, username, password) => {
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author) => {
  await page.getByText('create new blog').click()
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill(author)
  await page.getByLabel('url').fill('test-url.com')
  await page.getByRole('button', { name: /create/i }).click()
  await expect(page.getByText(`${title} ${author}`)).toBeVisible()
}

const addUser = async (request, name, username) => {
  await request.post('/api/users', {
    data: {
      name: name,
      username: username,
      password: '12345'
    }
  })
}

export { login, createBlog, addUser }