import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

const assertAlwaysDisplayedContent = () => {
  const title = screen.getByRole('heading', { name: /test title/i })
  const author = screen.getByRole('heading', { name: /test author/i })

  const url = screen.getByText('https://test.com', { exact: false })
  const likes = screen.getByText('5', { exact: false })

  expect(title).toBeDefined()
  expect(author).toBeDefined()
  expect(url).toBeVisible()
  expect(likes).toBeVisible()
}

describe('<Blog />', () => {
  const user = {
    name: 'Test User',
    username: 'testuser'
  }

  const blogData = {
    title: 'Test title',
    author: 'Test Author',
    likes: 5,
    url: 'https://test.com',
    user: user
  }

  test('renders content for logged out user', () => {
    render(<Blog blog={blogData} />)
    assertAlwaysDisplayedContent()

    const likeButton = screen.queryByText('like')
    const removeButton = screen.queryByText('remove')

    expect(likeButton).not.toBeInTheDocument()
    expect(removeButton).not.toBeInTheDocument()
  })

  test('renders content for logged in user', () => {
    render(<Blog blog={blogData} user={{ ...user, username: 'notcreator' }} />)
    assertAlwaysDisplayedContent()

    const likeButton = screen.getByRole('button', { name: 'like' })
    const removeButton = screen.queryByText('remove')

    expect(likeButton).toBeVisible()
    expect(removeButton).not.toBeInTheDocument()
  })

  test('renders content for logged in user who is the creator', () => {
    render(<Blog blog={blogData} user={user} />)
    assertAlwaysDisplayedContent()

    const likeButton = screen.getByRole('button', { name: 'like' })
    const removeButton = screen.getByRole('button', { name: 'remove' })

    expect(likeButton).toBeVisible()
    expect(removeButton).toBeVisible()
  })

  test('the like event handler is triggered twice if clicked twice', async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={blogData} user={user} handleLike={mockHandler} />)

    const event = userEvent.setup()
    const likeButton = screen.getByRole('button', { name: 'like' })
    await event.click(likeButton)
    await event.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})