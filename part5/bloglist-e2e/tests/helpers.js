const login = async (page, username, password) => {
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button').click()
}

const createBlog = async (page, title, author) => {
  await page.getByText('create new blog').click()
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill(author)
  await page.getByLabel('url').fill('test-url.com')
  await page.getByRole('button', { name: /create/i }).click()
} 

export { login, createBlog }