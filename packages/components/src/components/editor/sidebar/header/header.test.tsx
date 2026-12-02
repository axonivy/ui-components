import { IvyIcons } from '@axonivy/ui-icons';
import { customRender, screen } from 'test-utils';
import { Default, WithMessages } from './header.stories';

const Header = Default.Component;
const MessageHeader = WithMessages.Component;

test('header', async () => {
  customRender(<Header title='test' icon={IvyIcons.InfoCircle} />);
  expect(screen.getByText('test')).toBeInTheDocument();
  expect(screen.getByRole('button')).toHaveAccessibleName('Help');
});

test('messages', async () => {
  customRender(<MessageHeader />);
  expect(screen.getAllByRole('paragraph')).toHaveLength(3);
  expect(screen.getAllByRole('paragraph')[0]).toHaveAttribute('data-state', 'error');
  expect(screen.getAllByRole('paragraph')[0]).toHaveTextContent('Parameter code: Variable');
});
