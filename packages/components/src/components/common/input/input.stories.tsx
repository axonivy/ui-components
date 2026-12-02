import preview from '../../../storybook/preview';
import { Button } from '@/components/common/button/button';
import { BasicField } from '@/components/common/field/field';
import { IvyIcons } from '@axonivy/ui-icons';
import { Input, InputGroup, PasswordInput, SearchInput } from './input';

const meta = preview.meta({
  title: 'Common/Input',
  component: Input,
  args: {
    disabled: false
  }
});

export const Default = meta.story({
  render: props => <Input type='email' placeholder='Email' {...props} />
});

export const WithLabel = meta.story({
  render: props => (
    <BasicField label='Name'>
      <Input {...props} />
    </BasicField>
  )
});

export const WithButton = meta.story({
  render: props => (
    <BasicField label='Name'>
      <InputGroup>
        <Input {...props} />
        <Button type='submit' icon={IvyIcons.ListSearch} />
      </InputGroup>
    </BasicField>
  )
});

export const File = meta.story({
  render: props => (
    <BasicField label='File'>
      <Input type='file' {...props} />
    </BasicField>
  )
});

export const Password = meta.type<{ args: { value?: string; onChange?: (change: string) => void } }>().story({
  render: props => (
    <BasicField label='Password'>
      <PasswordInput {...props} />
    </BasicField>
  )
});

export const Search = meta.story({
  render: () => <SearchInput placeholder='Search...' />
});
