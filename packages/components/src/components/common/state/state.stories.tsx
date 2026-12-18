import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { StateDot } from './state';

const meta = preview.meta({ component: StateDot });

export const Configured = meta.story({ args: { state: 'configured' } });
export const Warning = meta.story({ args: { state: 'warning' } });
export const WithMessages = meta.story({
  args: { state: 'configured', messages: [{ variant: 'error', message: 'Connection failed' }] }
});

Configured.test('state is named without a tooltip', async ({ canvas }) => {
  await expect(canvas.getByRole('status')).toHaveAccessibleName('configured');
});

Warning.test('caller can provide a localized label', { args: { 'aria-label': 'Warnung' } }, async ({ canvas }) => {
  await expect(canvas.getByRole('status')).toHaveAccessibleName('Warnung');
});

WithMessages.test('messages are available without opening the visual hint', async ({ canvas, userEvent }) => {
  const status = canvas.getByRole('status');
  await expect(status).toHaveAccessibleName('error: Connection failed');
  await expect(screen.queryByText('Connection failed')).not.toBeInTheDocument();
  await userEvent.hover(status);
  await waitFor(async () => expect(screen.getByText('Connection failed')).toBeVisible());
  await expect(status).toHaveAccessibleName('error: Connection failed');
});
