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

  it('shows the Swiggy sales project with a GitHub link', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Swiggy Sales Analysis Dashboard' })).toBeInTheDocument()
    expect(screen.getByAltText('Swiggy Sales Analysis Dashboard dashboard preview')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /GitHub/i }).some((link) =>
      link.getAttribute('href') === 'https://github.com/Vivek-kumar-027/Sales-sweegy-excel-project',
    )).toBe(true)
  })
})
