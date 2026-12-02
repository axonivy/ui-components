import { customRender, screen, userEvent } from 'test-utils';
import { Default } from './dialog.stories';

const DefaultDialog = Default.Component;

test('BasicDialog', async () => {
  customRender(<DefaultDialog />);
  expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
  expect(screen.getByRole('button', { name: 'Cancel' })).be.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
});
