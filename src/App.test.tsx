import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'

class IntersectionObserverMock implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = '0px'
  readonly thresholds = [0]

  disconnect() {}
  observe() {}
  takeRecords(): IntersectionObserverEntry[] { return [] }
  unobserve() {}
}

globalThis.IntersectionObserver = IntersectionObserverMock

describe('portfolio', () => {
  it('identifies the candidate and primary actions', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /Hi, I’m Vivek Kumar/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View Projects/i })).toHaveAttribute('href', '#projects')
  })
})
