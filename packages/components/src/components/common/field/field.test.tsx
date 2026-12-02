import { customRender, screen } from 'test-utils';
import { WithControl, WithMessage } from './field.stories';

const ControlField = WithControl.Component;
const MessageField = WithMessage.Component;

test('control', () => {
  customRender(<ControlField />);
  expect(screen.getByRole('button', { name: 'Remove row' })).toBeVisible();
});

test('message', async () => {
  customRender(<MessageField />);
  const input = screen.getByRole('textbox');
  const message = screen.getByRole('paragraph');
  expect(input).toHaveAttribute('aria-describedby', message.id);
});
