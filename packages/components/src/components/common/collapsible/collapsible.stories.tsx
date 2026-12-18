import preview from '../../../storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { ButtonGroup } from '@/components/common/button/button';
import { Message, type MessageData } from '@/components/common/message/message';
import { IvyIcons } from '@axonivy/ui-icons';
import {
  BasicCollapsible,
  type BasicCollapsibleProps,
  Collapsible,
  CollapsibleContent,
  CollapsibleState,
  CollapsibleTrigger,
  type CollapsibleControlProps
} from './collapsible';

const meta = preview.meta({
  title: 'Common/Collapsible',
  component: Collapsible
});

export const Default = meta.story({
  render: () => (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>
        <div>Base UI primitives</div>
        <div>@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
});

export const State = meta.type<{ args: { state?: 'configured' | 'warning' | 'error'; messages?: MessageData[] } }>().story({
  argTypes: {
    state: { control: 'select', options: ['configured', 'warning', 'error'] }
  },
  args: {
    messages: [
      { variant: 'warning', message: 'this is a warning' },
      { variant: 'info', message: 'info message' }
    ],
    state: undefined
  },
  render: ({ state, messages }) => {
    return (
      <Collapsible>
        <CollapsibleTrigger state={<CollapsibleState state={state} messages={messages} />}>Toggle</CollapsibleTrigger>
        <CollapsibleContent>
          <div>Base UI primitives</div>
          <div>@stitches/react</div>
        </CollapsibleContent>
      </Collapsible>
    );
  }
});

export const Controls = meta.story({
  render: () => {
    const control = (props: CollapsibleControlProps) => (
      <ButtonGroup
        {...props}
        controls={[
          { icon: IvyIcons.ArrowsMaximize, onClick: () => alert('Maximize'), title: 'Maximize' },
          { icon: IvyIcons.Search, onClick: () => alert('yey'), title: 'Search', toggle: true }
        ]}
      />
    );
    return (
      <Collapsible>
        <CollapsibleTrigger control={control}>Toggle</CollapsibleTrigger>
        <CollapsibleContent>
          <div>Base UI primitives</div>
          <div>@stitches/react</div>
        </CollapsibleContent>
      </Collapsible>
    );
  }
});

export const Basic = meta.type<{ args: Pick<BasicCollapsibleProps, 'open' | 'defaultOpen' | 'state' | 'controls'> }>().story({
  args: {
    open: undefined,
    state: { messages: [{ variant: 'warning', message: 'there is a warning in here' }] },
    controls: [
      { icon: IvyIcons.ArrowsMaximize, onClick: () => alert('Maximize'), title: 'Maximize' },
      { icon: IvyIcons.Search, onClick: () => alert('yey'), title: 'Search', toggle: true }
    ]
  },
  render: props => {
    return (
      <BasicCollapsible {...props} label='Basic'>
        <Message variant='warning' message='there is a warning in here' />
      </BasicCollapsible>
    );
  }
});

Default.test('open', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(canvas.queryByRole('region')).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(canvas.getByRole('region')).toHaveTextContent('Base UI primitives');

  await userEvent.click(trigger);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await waitFor(async () => expect(canvas.queryByRole('region')).not.toBeInTheDocument());
});

Default.test('keyboard', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button');
  await expect(canvas.queryByRole('region')).not.toBeInTheDocument();

  await userEvent.tab();
  await expect(trigger).toHaveFocus();

  await userEvent.keyboard('[Enter]');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(canvas.getByRole('region')).toHaveTextContent('Base UI primitives');

  await userEvent.keyboard('[Space]');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

State.test('state', async ({ canvas }) => {
  const state = canvas.getByRole('status');
  await expect(state).toHaveAttribute('data-state', 'warning');
});

Controls.test('control', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Toggle' }));
  await expect(canvas.getByRole('button', { name: 'Maximize' })).toBeVisible();
});

Basic.test('Starts closed without state', { args: { state: undefined } }, async ({ canvas }) => {
  await expect(canvas.getByRole('button', { name: /^Basic/ })).toHaveAttribute('aria-expanded', 'false');
});

Basic.test('Starts closed with empty messages', { args: { state: { messages: [] } } }, async ({ canvas }) => {
  await expect(canvas.getByRole('button', { name: /^Basic/ })).toHaveAttribute('aria-expanded', 'false');
});

Basic.test('Starts closed with messages and defaultOpen false', { args: { defaultOpen: false } }, async ({ canvas }) => {
  await expect(canvas.getByRole('button', { name: 'Basic warning: there is a warning in here' })).toHaveAttribute('aria-expanded', 'false');
});

Basic.test('Starts open with messages', async ({ canvas }) => {
  await expect(canvas.getByRole('button', { name: /^Basic/ })).toHaveAttribute('aria-expanded', 'true');
});

Basic.test('Starts open without state and defaultOpen true', { args: { state: undefined, defaultOpen: true } }, async ({ canvas }) => {
  await expect(canvas.getByRole('button', { name: /^Basic/ })).toHaveAttribute('aria-expanded', 'true');
});

Basic.test(
  'Starts open with empty messages and defaultOpen true',
  { args: { state: { messages: [] }, defaultOpen: true } },
  async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /^Basic/ })).toHaveAttribute('aria-expanded', 'true');
  }
);
