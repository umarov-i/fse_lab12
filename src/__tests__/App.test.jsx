import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('App', () => {
  it('renders the heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('React App')
  })

  it('renders the counter button with initial count of 0', () => {
    render(<App />)
    expect(screen.getByRole('button')).toHaveTextContent('Count is 0')
  })

  it('increments count when the button is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    const button = screen.getByRole('button')
    await user.click(button)

    expect(button).toHaveTextContent('Count is 1')
  })

  it('increments count multiple times', async () => {
    const user = userEvent.setup()
    render(<App />)

    const button = screen.getByRole('button')
    await user.click(button)
    await user.click(button)
    await user.click(button)

    expect(button).toHaveTextContent('Count is 3')
  })

  it('renders the HMR instruction text', () => {
    render(<App />)
    expect(screen.getByText(/Edit/)).toBeInTheDocument()
    expect(screen.getByText('src/App.jsx')).toBeInTheDocument()
  })

  it('has the correct structure with app and card classes', () => {
    const { container } = render(<App />)
    expect(container.querySelector('.app')).toBeInTheDocument()
    expect(container.querySelector('.card')).toBeInTheDocument()
  })

  it('each render starts with a fresh count of 0', () => {
    const { unmount } = render(<App />)
    expect(screen.getByRole('button')).toHaveTextContent('Count is 0')
    unmount()

    render(<App />)
    expect(screen.getByRole('button')).toHaveTextContent('Count is 0')
  })
})
