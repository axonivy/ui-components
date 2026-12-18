import preview from '../../../storybook/preview';
import { expect, fn } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { IvyIcons } from '@axonivy/ui-icons';
import { ToggleGroup, ToggleGroupItem } from './toggleGroup';

const meta = preview.meta({
  title: 'Common/ToggleGroup',
  component: ToggleGroup,
  argTypes: {
    type: { control: 'select', options: ['single', 'multiple'] },
    gap: { control: 'select', options: [1, 2, 3, 4] }
  },
  args: {
    disabled: false,
    type: 'single',
    gap: 2
  }
});

export const Default = meta.story({
  render: props => (
    <ToggleGroup {...props} aria-label='Class selection'>
      <ToggleGroupItem value='data-class' asChild>
        <Button>Option 1</Button>
      </ToggleGroupItem>
      <ToggleGroupItem value='business-data-class' asChild>
        <Button icon={IvyIcons.AlignVertical}>Option 2</Button>
      </ToggleGroupItem>
      <ToggleGroupItem value='entity-class' asChild>
        <Button>Option 1</Button>
      </ToggleGroupItem>
    </ToggleGroup>
  )
});

//as soon as mobile/table icons are available, they still have to be adapted here
export const OnlyIcon = meta.story({
  render: props => (
    <ToggleGroup {...props} aria-label='Class selection'>
      <ToggleGroupItem value='desktop' asChild>
        <Button icon={IvyIcons.EventStart} size='large' />
      </ToggleGroupItem>
      <ToggleGroupItem value='tablet' asChild>
        <Button icon={IvyIcons.DeviceTablet} size='large' />
      </ToggleGroupItem>
      <ToggleGroupItem value='mobile' asChild>
        <Button icon={IvyIcons.DeviceMobile} size='large' />
      </ToggleGroupItem>
    </ToggleGroup>
  )
});

Default.test('single selection and callback', { args: { onValueChange: fn() } }, async ({ canvas, userEvent, args }) => {
  const [first, second] = canvas.getAllByRole('button');
  if (!first || !second) throw new Error('Expected two toggle items');
  await userEvent.click(first);
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await expect(args.onValueChange).toHaveBeenLastCalledWith('data-class');
  await userEvent.click(second);
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(second).toHaveAttribute('aria-pressed', 'true');
  await expect(args.onValueChange).toHaveBeenLastCalledWith('business-data-class');
});

Default.test('disabled group', { args: { disabled: true } }, async ({ canvas }) => {
  for (const item of canvas.getAllByRole('button')) {
    await expect(item).toBeDisabled();
  }
});
