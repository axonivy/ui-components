import preview from '../../../storybook/preview';
import { BasicField } from '@/components/common/field/field';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { vars } from '@/styles/theme.css';
import { IvyIcons } from '@axonivy/ui-icons';
import { Combobox, type ComboboxOption } from './combobox';

const meta = preview.meta({
  title: 'Common/Combobox',
  component: Combobox,
  args: {
    disabled: false
  }
});

const languages = [
  { label: 'English', value: 'en', icon: IvyIcons.Receive, info: 'this is additional info' },
  { label: 'French', value: 'fr', icon: IvyIcons.Check, info: 'crazy language' },
  { label: 'German', value: 'de' },
  { label: 'Spanish', value: 'es' },
  { label: 'Portuguese', value: 'pt' },
  { label: 'Russian', value: 'ru' },
  { label: 'Japanese', value: 'ja' },
  { label: 'Korean', value: 'ko' },
  { label: 'Chinese', value: 'zh' },
  { label: 'Italian', value: 'it' },
  { label: 'Dutch', value: 'nl' },
  { label: 'Swedish', value: 'sv' }
];

export const Default = meta.type<{ args: { disabled: boolean } }>().story({
  render: ({ disabled }: { disabled: boolean }) => <Combobox value='' onChange={() => {}} options={languages} disabled={disabled} />
} as never);

type ExtendedComboboxOption = ComboboxOption & {
  label: string;
  info?: string;
  icon?: IvyIcons;
};

export const WithExtendedItem = meta.type<{ args: { disabled: boolean } }>().story({
  render: ({ disabled }: { disabled: boolean }) => {
    const extendedOptionFilter = ({ value, label, info }: ExtendedComboboxOption, input?: string) => {
      if (!input) {
        return true;
      }
      const filterIncludes = (value?: string) => (value ? value.toLocaleLowerCase().includes(input.toLowerCase()) : false);
      return filterIncludes(value) || filterIncludes(label) || filterIncludes(info);
    };

    return (
      <Combobox
        value=''
        onChange={() => {}}
        options={languages}
        disabled={disabled}
        itemRender={option => <ExtendedComboboxItem {...option} />}
        optionFilter={extendedOptionFilter}
      />
    );
  }
} as never);

const ExtendedComboboxItem = ({ icon, label, info }: ExtendedComboboxOption) => (
  <Flex gap={1} alignItems='center'>
    {icon && <IvyIcon icon={icon} />}
    <span>{label}</span>
    <span style={{ color: vars.color.n700 }}>{info}</span>
  </Flex>
);

export const WithFieldset = meta.type<{ args: { disabled: boolean } }>().story({
  render: ({ disabled }: { disabled: boolean }) => (
    <BasicField label='Many entries' message={{ message: 'this is a warning', variant: 'warning' }}>
      <Combobox value='' onChange={() => {}} options={[...languages, ...languages]} disabled={disabled} />
    </BasicField>
  )
} as never);
