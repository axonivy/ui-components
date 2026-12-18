import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { Flex } from '@/components/common/flex/flex';
import { insciptionTabsData } from '@/components/common/tabs/inscriptionTabData';
import { IvyIcons } from '@axonivy/ui-icons';
import { useState } from 'react';
import { IvyIcon } from '../icon/icon';
import { BasicInscriptionTabs, Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const meta = preview.meta({
  title: 'Common/Tabs',
  component: Tabs,
  argTypes: {
    orientation: { type: 'string', control: 'select', options: ['horizontal', 'vertical'] },
    variant: { type: 'string', control: 'select', options: ['slim', 'inscription', undefined] }
  },
  args: {
    orientation: 'horizontal',
    variant: undefined
  }
});

export const Default = meta.story({
  render: props => (
    <Tabs defaultValue='attribute' {...props}>
      <Flex direction={props.orientation === 'vertical' ? 'row' : 'column'} gap={4} style={{ width: 300 }}>
        <TabsList>
          <TabsTrigger value='attribute'>
            <IvyIcon icon={IvyIcons.Attribute} />
            Attribute
          </TabsTrigger>
          <TabsTrigger value='functions'>
            <IvyIcon icon={IvyIcons.Function} />
            Functions
          </TabsTrigger>
        </TabsList>
        <TabsContent value='attribute'>Attribute list</TabsContent>
        <TabsContent value='functions'>Function list</TabsContent>
      </Flex>
    </Tabs>
  )
});

export const InscriptionTabs = meta.story({
  render: () => {
    const [tab, setTab] = useState('General');
    return <BasicInscriptionTabs value={tab} onChange={setTab} tabs={insciptionTabsData} />;
  }
});

Default.test('toggle', async ({ canvas, userEvent }) => {
  await expect(canvas.getByText('Attribute list')).toHaveTextContent('Attribute list');
  const func = canvas.getByRole('tab', { name: /Function/ });
  await userEvent.click(func);
  await expect(canvas.getByText('Function list')).toHaveTextContent('Function list');

  const attr = canvas.getByRole('tab', { name: /Attribute/ });
  await userEvent.click(attr);
  await expect(canvas.getByText('Attribute list')).toHaveTextContent('Attribute list');
});

Default.test('toggled with keyboard', async ({ canvas, userEvent }) => {

  const attr = canvas.getByRole('tab', { name: /Attribute/ });
  const func = canvas.getByRole('tab', { name: /Function/ });

  await userEvent.tab();
  await expect(attr).toHaveFocus();
  await expect(canvas.getByText('Attribute list')).toHaveTextContent('Attribute list');

  await userEvent.keyboard('[ArrowRight]');
  await expect(func).toHaveFocus();
  await expect(canvas.getByText('Function list')).toHaveTextContent('Function list');

  await userEvent.keyboard('[ArrowLeft]');
  await expect(attr).toHaveFocus();
  await expect(canvas.getByText('Attribute list')).toHaveTextContent('Attribute list');
});

InscriptionTabs.test('toggle basic inscription tabs', async ({ canvas, userEvent }) => {
  await expect(canvas.getByText('General Content')).toHaveTextContent('General Content');
  const header = canvas.getByRole('tab', { name: 'Header' });
  await userEvent.click(header);
  await expect(canvas.getByText('Header Content')).toHaveTextContent('Header Content');

  const general = canvas.getByRole('tab', { name: /General/ });
  await userEvent.click(general);
  await expect(canvas.getByText('General Content')).toHaveTextContent('General Content');
});
