import {fireEvent, render, waitFor} from '@testing-library/svelte'
import Form from './Form.svelte'
import FormHost from './FormHost.test.svelte'

describe('Form', () => {
  const submit = () => {}

  it('focuses the autofocus field when mounted', async () => {
    const {container} = render(FormHost)
    const input = container.querySelector('input[autofocus]')
    await waitFor(() => expect(document.activeElement).to.equal(input))
  })

  it('does not show invalid (unfilled) inputs by default', async () => {
    const {container} = render(Form, {submit})
    expect(container.querySelector('form')!.classList.contains('validated')).to.be.false
  })

  it('shows invalid inputs if requested', async () => {
    const {container} = render(Form, {submit, validated: true})
    expect(container.querySelector('form')!.classList.contains('validated')).to.be.true
  })

  it('calls submit on valid submit', async () => {
    const submit = vi.fn()
    const {container} = render(Form, {submit})
    await fireEvent.submit(container.querySelector('form')!)
    expect(submit).toHaveBeenCalled()
  })
})
