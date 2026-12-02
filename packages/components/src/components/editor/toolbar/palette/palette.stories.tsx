import preview from '../../../../storybook/preview';
import { expect, fn, screen } from 'storybook/test';
import { Flex } from '@/components/common/flex/flex';
import { Popover, PopoverArrow, PopoverContent, PopoverTrigger } from '@/components/common/popover/popover';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import type { ReactNode } from 'react';
import {
  BasicPalette,
  Palette,
  PaletteButton,
  PaletteButtonLabel,
  PaletteSection,
  type PaletteConfig,
  type PaletteItemConfig,
  type PaletteItemProps
} from './palette';

const meta = preview.meta({
  title: 'Editor/Toolbar/Palette',
  component: Palette
});

const sections: PaletteConfig['sections'] = {
  'Workflow Activities': [
    { name: 'User Task', description: 'User Task', icon: IvyIcons.UserTask, onClick: () => alert('User Task') },
    { name: 'User Dialog', description: 'User Dialog', icon: IvyIcons.UserDialog },
    { name: 'Script', description: 'Script', icon: IvyIcons.Script },
    { name: 'Call', description: 'Call', icon: IvyIcons.CallOutline },
    { name: 'Trigger', description: 'Trigger', icon: IvyIcons.Trigger }
  ],
  'Interface Events': [
    { name: 'Database', description: 'Database', icon: IvyIcons.DatabaseOutline },
    { name: 'Web Service', description: 'Web Service', icon: IvyIcons.WebService }
  ],
  'BPMN Activities': [{ name: 'Generic', description: 'Generic', icon: IvyIcons.CallOutline }]
};

export const Default = meta.story(() => (
  <BasicPalette sections={sections} options={{ searchPlaceholder: 'Search and click on an element', emptyMessage: 'No elements found' }} />
));

type CustomPaletteItemConfig = PaletteItemConfig & {
  svgIcon: ReactNode;
};

const customSections: PaletteConfig<CustomPaletteItemConfig>['sections'] = {
  Input: [
    {
      name: 'Input',
      description: 'Input',
      svgIcon: (
        <svg width='47' height='17' viewBox='0 0 47 17' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <rect x='0.571636' y='0.571636' width='45.8579' height='15.3706' rx='1.26324' stroke='#A3A3A3' strokeWidth='1.14327' />
          <path d='M4.4458 3.81055L4.4458 12.7024' stroke='#A3A3A3' strokeWidth='1.4679' strokeLinecap='round' />
        </svg>
      )
    },
    { name: 'Textarea', description: 'This is a custom textarea', svgIcon: '' },
    { name: 'DatePicker', description: 'DatePicker', svgIcon: '' },
    { name: 'Combobox', description: 'Combobox', svgIcon: '' },
    { name: 'DataTable', description: 'DataTable', svgIcon: '' }
  ],
  Selection: [
    { name: 'Checkbox', description: 'Checkbox', svgIcon: '' },
    { name: 'Radio', description: 'Radio', svgIcon: '' }
  ],
  Text: [{ name: 'Text', description: 'Text', svgIcon: '' }]
};

export const CustomPalette = meta.story(() => (
  <Palette
    sections={customSections}
    options={{
      searchPlaceholder: 'Search for description and drag an element',
      searchFilter: (item, term) => item.description.toLocaleLowerCase().includes(term.toLocaleLowerCase())
    }}
  >
    {(title, items) => (
      <PaletteSection key={title} title={title} items={items}>
        {item => <CustomPaletteItem key={item.name} {...item} />}
      </PaletteSection>
    )}
  </Palette>
));

const CustomPaletteItem = ({ name, description, svgIcon, classNames }: PaletteItemProps<CustomPaletteItemConfig>) => (
  <button className={cn(classNames.paletteItem, 'ui-palette-item')} title={description} style={{ cursor: 'grab' }} draggable={true}>
    <Flex direction='column' gap={1} alignItems='center'>
      <Flex className={cn(classNames.paletteItemIcon, 'ui-palette-item-icon')} justifyContent='center' alignItems='center'>
        {svgIcon}
      </Flex>
      <Flex justifyContent='center'>{name}</Flex>
    </Flex>
  </button>
);

export const PopoverPalette = meta.story(() => (
  <Flex gap={3}>
    <Popover>
      <PaletteButtonLabel label='Default Palette'>
        <PopoverTrigger asChild>
          <PaletteButton label='Default Palette' icon={IvyIcons.ActivitiesGroup} />
        </PopoverTrigger>
      </PaletteButtonLabel>
      <PopoverContent sideOffset={7} collisionPadding={10}>
        <PopoverArrow />
        <Default.Component />
      </PopoverContent>
    </Popover>
    <Popover>
      <PaletteButtonLabel label='Custom Palette'>
        <PopoverTrigger asChild>
          <PaletteButton label='Custom Palette' icon={IvyIcons.LaneSwimlanes} withoutChevron={true} />
        </PopoverTrigger>
      </PaletteButtonLabel>
      <PopoverContent sideOffset={7} collisionPadding={10}>
        <PopoverArrow />
        <CustomPalette.Component />
      </PopoverContent>
    </Popover>
  </Flex>
));

Default.test(
  'action',
  {
    beforeEach: () => {
      const original = window.alert;
      window.alert = fn();
      return () => {
        window.alert = original;
      };
    }
  },
  async ({ canvas, userEvent }) => {
    const userTask = canvas.getAllByRole('button')[0];
    await expect(userTask).toHaveAccessibleName('User Task');
    await userEvent.click(canvas.getByRole('button', { name: 'User Task' }));
    await expect(window.alert).toHaveBeenCalledWith('User Task');
  }
);

Default.test('search', async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole('heading')).toHaveLength(3);
  await expect(canvas.getAllByRole('button')).toHaveLength(8);

  await userEvent.type(canvas.getByRole('textbox'), 'ser');
  await expect(canvas.getAllByRole('heading')).toHaveLength(2);
  await expect(canvas.getAllByRole('button')).toHaveLength(4);
  await expect(canvas.getAllByRole('button')[1]).toHaveAccessibleName('User Task');

  await userEvent.type(canvas.getByRole('textbox'), 'asdf');
  await expect(canvas.queryByRole('heading')).not.toBeInTheDocument();
  await expect(canvas.getAllByRole('button')).toHaveLength(1);
  await expect(canvas.getByText('No elements found')).toBeInTheDocument();
});

Default.test(
  'keyboard',
  {
    beforeEach: () => {
      const original = window.alert;
      window.alert = fn();
      return () => {
        window.alert = original;
      };
    }
  },
  async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getAllByRole('button')[0]).toHaveFocus();
    await userEvent.keyboard('[Enter]');
    await expect(window.alert).toHaveBeenCalledWith('User Task');
  }
);

CustomPalette.test('custom', async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole('heading')).toHaveLength(3);
  await expect(canvas.getAllByRole('button')).toHaveLength(8);
  await expect(canvas.getAllByRole('button')[0]).toHaveAccessibleName('Input');
  await expect(canvas.getAllByRole('button')[0]).toHaveAttribute('draggable', 'true');

  await userEvent.type(canvas.getByRole('textbox'), 'custom');
  await expect(canvas.getAllByRole('heading')).toHaveLength(1);
  await expect(canvas.getAllByRole('button')).toHaveLength(2);
  await expect(canvas.getAllByRole('button')[1]).toHaveAccessibleName('Textarea');
});

PopoverPalette.test('popover', async ({ userEvent }) => {
  await userEvent.click(screen.getByRole('button', { name: 'Default Palette' }));
  await expect(screen.getByRole('button', { name: 'User Task' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Custom Palette' }));
  await expect(screen.getByRole('button', { name: 'Input' })).toBeInTheDocument();
});
