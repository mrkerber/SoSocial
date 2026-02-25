import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PostCreator } from '../components/PostCreator'

describe('PostCreator', () => {
  it('renders the app header', () => {
    render(<PostCreator />)
    expect(screen.getByText('SoSocial')).toBeInTheDocument()
    expect(screen.getByText(/Create the perfect social post in seconds/i)).toBeInTheDocument()
  })

  it('renders all template cards', () => {
    render(<PostCreator />)
    expect(screen.getByText('Share something')).toBeInTheDocument()
    expect(screen.getByText('Share an experience')).toBeInTheDocument()
    expect(screen.getByText('Recommend something')).toBeInTheDocument()
    expect(screen.getByText('Life update')).toBeInTheDocument()
    expect(screen.getByText('Ask a question')).toBeInTheDocument()
    expect(screen.getByText('Show appreciation')).toBeInTheDocument()
  })

  it('disables generate button when input is empty', () => {
    render(<PostCreator />)
    const btn = screen.getByRole('button', { name: /Generate Post/i })
    expect(btn).toBeDisabled()
  })

  it('enables generate button when input has text', async () => {
    render(<PostCreator />)
    const textarea = screen.getByRole('textbox')
    await userEvent.type(textarea, 'my cool news')
    const btn = screen.getByRole('button', { name: /Generate Post/i })
    expect(btn).not.toBeDisabled()
  })

  it('generates a post when button is clicked', async () => {
    render(<PostCreator />)
    const textarea = screen.getByRole('textbox')
    await userEvent.type(textarea, 'my cool news')
    fireEvent.click(screen.getByRole('button', { name: /Generate Post/i }))
    const output = screen.getByLabelText('Generated post')
    expect(output).toBeInTheDocument()
    expect(output.textContent).toContain('my cool news')
  })

  it('shows platform character counts after generating', async () => {
    render(<PostCreator />)
    const textarea = screen.getByRole('textbox')
    await userEvent.type(textarea, 'a test post')
    fireEvent.click(screen.getByRole('button', { name: /Generate Post/i }))
    expect(screen.getByText('X / Twitter')).toBeInTheDocument()
    expect(screen.getByText('Instagram')).toBeInTheDocument()
    expect(screen.getByText('Facebook')).toBeInTheDocument()
  })

  it('shows copy button after generating', async () => {
    render(<PostCreator />)
    const textarea = screen.getByRole('textbox')
    await userEvent.type(textarea, 'hello world')
    fireEvent.click(screen.getByRole('button', { name: /Generate Post/i }))
    expect(screen.getByRole('button', { name: /Copy post to clipboard/i })).toBeInTheDocument()
  })

  it('resets state when Start Over is clicked', async () => {
    render(<PostCreator />)
    const textarea = screen.getByRole('textbox')
    await userEvent.type(textarea, 'test content')
    fireEvent.click(screen.getByRole('button', { name: /Generate Post/i }))
    expect(screen.getByLabelText('Generated post')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Start Over/i }))
    expect(screen.queryByLabelText('Generated post')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveValue('')
  })

  it('changes template when a template card is clicked', async () => {
    render(<PostCreator />)
    await userEvent.click(screen.getByText('Ask a question'))
    expect(screen.getByText(/What do you want to ask your friends/i)).toBeInTheDocument()
  })
})
