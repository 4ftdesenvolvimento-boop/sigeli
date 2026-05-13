import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage'

describe('DashboardPage smoke', () => {
  it('renders the Sigeli heading', () => {
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    )
    expect(screen.getByText('Sigeli')).toBeInTheDocument()
  })

  it('renders the Dashboard title', () => {
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    )
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })
})

describe('build artifact smoke', () => {
  it('dist/index.html references a JS bundle', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require('fs') as typeof import('fs')
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require('path') as typeof import('path')
    const distPath = path.resolve(process.cwd(), 'dist/index.html')
    if (!fs.existsSync(distPath)) {
      console.warn('dist/index.html not found — run `npm run build` first to validate this check')
      return
    }
    const html = fs.readFileSync(distPath, 'utf-8')
    expect(html).toMatch(/src="[^"]*\.js"/)
  })
})
