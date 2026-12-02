import preview from '../../../storybook/preview';
import { Spinner } from './spinner';

const meta = preview.meta({
  title: 'Common/Spinner',
  component: Spinner,
  argTypes: {
    size: { type: 'string', control: 'select', options: [undefined, 'large', 'medium', 'small'] }
  },
  args: {
    size: undefined
  }
});

export const Default = meta.story({
  render: props => <Spinner {...props} />
});
