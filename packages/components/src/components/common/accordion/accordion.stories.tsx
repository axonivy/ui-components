import preview from '../../../storybook/preview';
import { ButtonGroup } from '@/components/common/button/button';
import { IvyIcons } from '@axonivy/ui-icons';
import { expect } from 'storybook/test';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionState,
  AccordionTrigger,
  BasicAccordionItem,
  type AccordionControlProps
} from './accordion';

const meta = preview.meta({
  title: 'Common/Accordion',
  component: Accordion,
  argTypes: {
    type: { control: 'select', description: 'Multiple open or only one', options: ['single', 'multiple'] }
  },
  args: {
    type: 'single'
  }
});

export const Default = meta.story({
  render: ({ type }) => (
    <Accordion type={type} collapsible>
      <AccordionItem value='item-1'>
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          <span>Yes. It adheres to the WAI-ARIA design pattern.</span>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-2'>
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          <span>Yes. It comes with default styles that matches the other components&apos; aesthetic.</span>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-3'>
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>
          <span>Yes. It&apos;s animated by default, but you can disable it if you prefer.</span>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
});

export const State = meta.story({
  render: () => {
    return (
      <Accordion type='single' collapsible>
        <AccordionItem value='item-1'>
          <AccordionTrigger>No state</AccordionTrigger>
          <AccordionContent>
            <span>Yes. It adheres to the WAI-ARIA design pattern.</span>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-2'>
          <AccordionTrigger state={<AccordionState state='configured' />}>Configured</AccordionTrigger>
          <AccordionContent>
            <span>Yes. It comes with default styles that matches the other components&apos; aesthetic.</span>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-3'>
          <AccordionTrigger state={<AccordionState messages={[{ message: 'warning', variant: 'warning' }]} />}>Warning</AccordionTrigger>
          <AccordionContent>
            <span>Yes. It&apos;s animated by default, but you can disable it if you prefer.</span>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-4'>
          <AccordionTrigger
            state={
              <AccordionState
                messages={[
                  { message: 'warning', variant: 'warning' },
                  { message: 'error', variant: 'error' }
                ]}
              />
            }
          >
            Error
          </AccordionTrigger>
          <AccordionContent>
            <span>Yes. It&apos;s animated by default, but you can disable it if you prefer.</span>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
});

export const Controls = meta.story({
  render: () => {
    const control = (props: AccordionControlProps) => (
      <ButtonGroup
        {...props}
        controls={[
          { icon: IvyIcons.Undo, onClick: () => alert('Reset'), title: 'Reset' },
          { icon: IvyIcons.Search, onClick: () => alert('yey'), title: 'Search', toggle: true }
        ]}
      />
    );
    return (
      <Accordion type='single' collapsible>
        <AccordionItem value='item-1'>
          <AccordionTrigger>No control</AccordionTrigger>
          <AccordionContent>
            <span>Yes. It adheres to the WAI-ARIA design pattern.</span>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-2'>
          <AccordionTrigger control={control}>With control</AccordionTrigger>
          <AccordionContent>
            <span>Yes. It comes with default styles that matches the other components&apos; aesthetic.</span>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
});

export const Basic = meta.story({
  render: () => (
    <Accordion type='single' collapsible>
      <BasicAccordionItem label='Sticky header'>
        <div style={{ height: '100vh' }}>Very much content, so you need to scroll down to see all.</div>
      </BasicAccordionItem>
      <BasicAccordionItem label='With message' state={{ messages: [{ variant: 'warning', message: 'there is a warning in here' }] }}>
        <div style={{ height: '100vh' }}>Yes. It comes with default styles that matches the other components&apos; aesthetic.</div>
      </BasicAccordionItem>
      <BasicAccordionItem
        label='With controls'
        controls={[
          { icon: IvyIcons.ArrowsMaximize, onClick: () => alert('Maximize'), title: 'Maximize' },
          { icon: IvyIcons.Search, onClick: () => alert('yey'), title: 'Search', toggle: true }
        ]}
      >
        <div style={{ height: '100vh' }}>Yes. It&apos;s animated by default, but you can disable it if you prefer.</div>
      </BasicAccordionItem>
    </Accordion>
  )
});

Default.test('Opens one panel at a time', async ({ canvas, userEvent }) => {
  const items = canvas.getAllByRole('button');
  await expect(items).toHaveLength(3);
  await expect(items.at(0)).toHaveAttribute('aria-expanded', 'false');
  await expect(canvas.queryByRole('region')).not.toBeInTheDocument();

  await userEvent.click(canvas.getByRole('button', { name: 'Is it accessible?' }));
  await expect(items.at(0)).toHaveAttribute('aria-expanded', 'true');
  await expect(canvas.getByRole('region')).toHaveTextContent('WAI-ARIA design pattern');

  await userEvent.click(canvas.getByRole('button', { name: 'Is it styled?' }));
  await expect(items.at(0)).toHaveAttribute('aria-expanded', 'false');
  await expect(items.at(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(canvas.getByRole('region', { name: 'Is it styled?' })).toHaveTextContent('default styles');
});

Default.test('Toggles a panel with the keyboard', async ({ canvas, userEvent }) => {
  const items = canvas.getAllByRole('button');
  await expect(canvas.queryByRole('region')).not.toBeInTheDocument();

  await userEvent.tab();
  await expect(items.at(0)).toHaveFocus();

  await userEvent.tab();
  await expect(items.at(1)).toHaveFocus();

  await userEvent.keyboard('[Enter]');
  await expect(items.at(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(canvas.getByRole('region')).toHaveTextContent('default styles');

  await userEvent.keyboard('[Space]');
  await expect(items.at(1)).toHaveAttribute('aria-expanded', 'false');
});

State.test('Shows configured, warning, and error states', async ({ canvas }) => {
  const states = canvas.getAllByRole('status');
  await expect(states).toHaveLength(3);
  await expect(states.at(0)).toHaveAttribute('data-state', 'configured');
  await expect(states.at(1)).toHaveAttribute('data-state', 'warning');
  await expect(states.at(2)).toHaveAttribute('data-state', 'error');
});

Controls.test('Shows the reset control when expanded', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'With control' });
  await expect(trigger).toBeVisible();
  await expect(canvas.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument();
  await userEvent.click(trigger);
  await expect(canvas.getByRole('button', { name: 'Reset' })).toBeVisible();
});
