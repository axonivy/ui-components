import preview from '../../../storybook/preview';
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
