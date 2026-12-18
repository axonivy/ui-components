import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { Combobox } from '@/components/common/combobox-ds/combobox';
import { BasicField } from '@/components/common/field/field';
import { Flex } from '@/components/common/flex/flex';
import { Input } from '@/components/common/input/input';
import { BasicSelect } from '@/components/common/select/select';
import { Textarea } from '@/components/common/textarea/textarea';
import { IvyIcons } from '@axonivy/ui-icons';
import { useState, type ComponentProps } from 'react';
import { BasicCombobox, BasicMultiCombobox } from '@/components/common/combobox/combobox';
import {
  BasicDialogContent,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from './dialog';

const meta = preview.meta({
  title: 'Common/Dialog',
  component: Dialog,
  args: {
    modal: true
  }
});

const title = 'This is our Title';

const description =
  'Lorem Ipsum is simply dummy text of the printing and typesetting industry.' +
  'em Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown ' +
  'printer took a galley of type and scrambled it to make a type specimen book.';

const CancelButton = (props: ComponentProps<typeof Button>) => (
  <Button variant='outline' size='large' {...props}>
    Cancel
  </Button>
);

const SubmitButton = (props: ComponentProps<typeof Button>) => (
  <Button variant='primary' size='large' icon={IvyIcons.Check} {...props}>
    Save
  </Button>
);

const fruits: ReadonlyArray<{ value: string; label: string }> = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'grape', label: 'Grape' },
  { value: 'kiwi', label: 'Kiwi' },
  { value: 'mango', label: 'Mango' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'watermelon', label: 'Watermelon' },
  { value: 'pineapple', label: 'Pineapple' },
  { value: 'peach', label: 'Peach' },
  { value: 'pear', label: 'Pear' },
  { value: 'plum', label: 'Plum' },
  { value: 'raspberry', label: 'Raspberry' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'blackberry', label: 'Blackberry' }
];

export const Default = meta.story({
  render: props => {
    return (
      <Dialog {...props}>
        <DialogTrigger asChild>
          <Button variant={'outline'}>Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <Flex direction='column' gap={4}>
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>

            <Flex direction='column' gap={2}>
              <BasicField label='Name'>
                <Input />
              </BasicField>
              <BasicField label='Comment'>
                <Textarea />
              </BasicField>
              <BasicField label='Fruit'>
                <BasicSelect items={fruits} />
              </BasicField>
              <BasicField label='Car'>
                <Combobox
                  value=''
                  onChange={() => {}}
                  options={[
                    { value: 'bmv' },
                    { value: 'volvo' },
                    { value: 'audi' },
                    { value: 'mercedes' },
                    { value: 'ferrari' },
                    { value: 'lamborghini' },
                    { value: 'porsche' },
                    { value: 'tesla' },
                    { value: 'bugatti' },
                    { value: 'koenigsegg' },
                    { value: 'pagani' },
                    { value: 'mclaren' },
                    { value: 'aston martin' },
                    { value: 'jaguar' },
                    { value: 'land rover' },
                    { value: 'mini' },
                    { value: 'subaru' },
                    { value: 'mazda' },
                    { value: 'nissan' }
                  ]}
                />
              </BasicField>
            </Flex>

            <DialogFooter>
              <DialogClose asChild>
                <CancelButton />
              </DialogClose>
              <DialogClose asChild>
                <SubmitButton />
              </DialogClose>
            </DialogFooter>
          </Flex>
        </DialogContent>
      </Dialog>
    );
  }
});

export const WithBasicDialogContent = meta.story({
  render: props => {
    return (
      <Dialog {...props}>
        <DialogTrigger asChild>
          <Button variant={'outline'}>Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <BasicDialogContent title={title} description={description} cancel={<CancelButton />} submit={<SubmitButton />}>
            <BasicField label='Name'>
              <Input />
            </BasicField>
            <BasicField label='Comment'>
              <Textarea />
            </BasicField>
            <BasicField label='Fruit'>
              <BasicSelect items={fruits} />
            </BasicField>
            <BasicField label='Car'>
              <Combobox value='' onChange={() => {}} options={[{ value: 'bmv' }, { value: 'volvo' }]} />
            </BasicField>
          </BasicDialogContent>
        </DialogContent>
      </Dialog>
    );
  }
});

Default.test('BasicDialog', async ({ userEvent }) => {
  const trigger = screen.getByRole('button', { name: 'Open Dialog' });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(trigger);
  const dialog = await screen.findByRole('dialog');
  await waitFor(async () => expect(screen.getByRole('button', { name: 'Cancel' })).toBeVisible());
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  await waitFor(async () => expect(dialog).toHaveAttribute('data-closed', ''));
  await waitFor(async () => expect(trigger).toHaveFocus(), { timeout: 5000 });
});

export const NestedPopups = meta.story({
  render: () => {
    const [car, setCar] = useState('');
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open nested controls</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Nested controls</DialogTitle>
          <DialogDescription>Menus portal to the document body without a container workaround.</DialogDescription>
          <BasicField label='Language'>
            <BasicCombobox
              items={[
                { value: 'ts', label: 'TypeScript' },
                { value: 'java', label: 'Java' }
              ]}
            />
          </BasicField>
          <BasicField label='Languages'>
            <BasicMultiCombobox
              items={[
                { value: 'ts', label: 'TypeScript' },
                { value: 'java', label: 'Java' }
              ]}
            />
          </BasicField>
          <BasicField label='Car'>
            <Combobox value={car} onChange={setCar} options={[{ value: 'Volvo' }, { value: 'Audi' }]} />
          </BasicField>
          <BasicField label='Fruit'>
            <BasicSelect items={fruits} />
          </BasicField>
        </DialogContent>
      </Dialog>
    );
  }
});

NestedPopups.test('Tab moves focus to the next field while a combobox is open', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Open nested controls' }));
  const language = await screen.findByRole('combobox', { name: 'Language' });
  await userEvent.click(language);
  await userEvent.keyboard('[ArrowDown]');
  await expect(language).toHaveAttribute('aria-expanded', 'true');
  await waitFor(async () => expect(screen.getByRole('option', { name: 'TypeScript' })).toBeVisible());
  await userEvent.tab();
  await expect(screen.getByRole('combobox', { name: 'Languages' })).toHaveFocus();
});

NestedPopups.test('nested menus and focus restoration', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open nested controls' });
  await userEvent.click(trigger);
  const language = await screen.findByRole('combobox', { name: 'Language' });
  await userEvent.type(language, 'Type');
  await userEvent.click(await screen.findByRole('option', { name: 'TypeScript' }));
  await expect(language).toHaveValue('TypeScript');
  const languages = screen.getByRole('combobox', { name: 'Languages' });
  await userEvent.type(languages, 'Java');
  await userEvent.click(await screen.findByRole('option', { name: 'Java' }));
  await expect(languages).toHaveAttribute('data-value', 'java');
  await expect(screen.getByRole('dialog')).toHaveAttribute('data-open', '');
  const car = screen.getByRole('combobox', { name: 'Car' });
  await userEvent.type(car, 'Vol');
  await waitFor(async () => expect(screen.getByRole('option', { name: 'Volvo' })).toBeVisible());
  await expect(car).toHaveFocus();
  await expect(car).toHaveAttribute('aria-expanded', 'true');
  await userEvent.keyboard('[Escape]');
  await waitFor(async () => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
  await expect(screen.getByRole('dialog')).toBeVisible();
  await expect(car).toHaveFocus();
  await userEvent.clear(car);
  await userEvent.type(car, 'Vol');
  await userEvent.click(await screen.findByRole('option', { name: 'Volvo' }));
  await expect(car).toHaveValue('Volvo');
  await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
  await userEvent.click(await screen.findByRole('option', { name: 'Banana' }));
  await expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveTextContent('Banana');
  await userEvent.keyboard('[Escape]');
  await waitFor(async () => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  await expect(trigger).toHaveFocus();
});
