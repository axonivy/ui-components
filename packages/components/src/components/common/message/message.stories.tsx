import preview from '../../../storybook/preview';
import { expect, fn, screen, waitFor } from 'storybook/test';
import { BasicField } from '@/components/common/field/field';
import { Input } from '@/components/common/input/input';
import { Message } from './message';

const meta = preview.meta({
  title: 'Common/Message',
  component: Message,
  argTypes: {
    variant: { type: 'string', control: 'select', options: [undefined, 'description', 'info', 'warning', 'error'] }
  },
  args: {
    message: 'This is a message',
    variant: undefined
  }
});

export const Default = meta.story({
  render: props => <Message {...props} />
});

export const WithInput = meta.story({
  render: ({ message, variant }) => (
    <BasicField label='Name' message={{ message, variant }}>
      <Input />
    </BasicField>
  )
});

export const WithLink = meta.story({
  render: () => (
    <Message>
      This is an{' '}
      <a href='#' className='text-blue-600'>
        embedded
      </a>{' '}
      link.
    </Message>
  )
});

export const WithReference = meta.story({
  args: {
    variant: 'warning',
    reference: {
      tooltip: 'ivy.dataclass.persistent-type-not-whitelisted',
      openUrl: () =>
        window.open(
          'https://developer.axonivy.com/doc/14.0/en/reference/validation/codes/ivy.dataclass.persistent-type-not-whitelisted.html',
          '_blank',
          'noopener,noreferrer'
        )
    }
  }
});

export const WithWrappedReference = meta.story({
  args: {
    ...WithReference.input.args,
    className: 'w-40',
    message: 'This message wraps onto multiple lines before the reference icon.'
  }
});

export const MultiOrSingleLine = meta.story({
  args: {
    singleLine: false,
    message:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
  },
  render: props => <Message {...props} />
});

Default.test('message', async ({ canvas }) => {
  await expect(canvas.getByRole('paragraph')).not.toHaveAttribute('data-state');
  await expect(canvas.getByRole('paragraph')).toHaveTextContent('This is a message');
  await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
});

Default.test('description', { args: { variant: 'description' } }, async ({ canvas }) => {
  await expect(canvas.getByRole('paragraph')).toHaveAttribute('data-state', 'description');
});

Default.test('info', { args: { variant: 'info' } }, async ({ canvas }) => {
  await expect(canvas.getByRole('paragraph')).toHaveAttribute('data-state', 'info');
});

Default.test('warning', { args: { variant: 'warning' } }, async ({ canvas }) => {
  await expect(canvas.getByRole('paragraph')).toHaveAttribute('data-state', 'warning');
});

Default.test('error', { args: { variant: 'error' } }, async ({ canvas }) => {
  await expect(canvas.getByRole('paragraph')).toHaveAttribute('data-state', 'error');
});

WithLink.test('link', async ({ canvas }) => {
  await expect(canvas.getByRole('link')).toHaveTextContent('embedded');
});

Default.test(
  'reference shows its tooltip on hover and calls openUrl on click',
  { args: { reference: { tooltip: 'Open documentation', openUrl: fn() }, variant: 'warning', singleLine: true } },
  async ({ canvas, userEvent, args }) => {
    const reference = canvas.getByRole('button', { name: 'Open documentation' });
    await expect(canvas.getByRole('paragraph')).toContainElement(reference);
    await expect(screen.queryByText('Open documentation')).not.toBeInTheDocument();
    await userEvent.hover(reference);
    await waitFor(async () => expect(screen.getByText('Open documentation')).toBeVisible());
    await expect(reference).toHaveAccessibleName('Open documentation');
    await expect(reference).not.toHaveAttribute('aria-describedby');
    await expect(args.reference?.openUrl).not.toHaveBeenCalled();
    await userEvent.click(reference);
    await expect(args.reference?.openUrl).toHaveBeenCalledTimes(1);
  }
);
