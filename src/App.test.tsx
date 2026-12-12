import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'

describe('portfolio', () => {
  it('identifies the candidate and primary actions', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /Hi, I’m Vivek Kumar/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View Projects/i })).toHaveAttribute('href', '#projects')
  })
})
