import { render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it } from 'vitest'
import { JamDisplayContextProvider } from '@/context/JamDisplayContextProvider'
import i18n from '@/i18n/config'
import { Address } from './Address'

const address = 'bcrt1qrnz0thqslhxu86th069r9j6y7ldkgs2tzgf5wx'

describe('<Address />', () => {
  beforeAll(async () => {
    await i18n.changeLanguage('en')
  })

  it('gives the icon-only copy button an accessible name', () => {
    render(<Address value={address} />, { wrapper: JamDisplayContextProvider })

    expect(screen.getByRole('button', { name: 'Copy Bitcoin address' })).toBeInTheDocument()
  })

  it('does not add a copy control for a display-only address', () => {
    render(<Address value={address} copyable={false} />, { wrapper: JamDisplayContextProvider })

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
