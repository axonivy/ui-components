import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { inputBadge, inputBadgeText } from './inputBadge.css';
import { IvyIcons } from '@axonivy/ui-icons';
import { BasicField } from '../field/field';
import { InputBadge, InputBadgeArea } from './inputBadge';

const badgeProps = [
  {
    regex: /#{\s+data\.[^}]+}/,
    icon: IvyIcons.File,
    badgeTextGen: (text: string) => text.substring(text.lastIndexOf('.') + 1, text.length - 1)
  },
  {
    regex: /#{\s+logic\.[^}]+}/,
    icon: IvyIcons.Process,
    badgeTextGen: (text: string) => text.replace('#{', '').replace('}', '').trim()
  },
  {
    regex: /<%=[^%>]+%>/,
    icon: IvyIcons.Cms,
    badgeTextGen: (text: string) => text,
    tooltip: (text: string) => <div>info: {text}</div>
  },
  {
    regex: /#{[^}]+}/,
    icon: IvyIcons.StartProgram,
    badgeTextGen: (text: string) => text.replaceAll(/#{\s*|\s*}/g, '')
  }
];

const meta = preview.meta({
  title: 'Common/InputBadge',
  component: InputBadge,
  argTypes: {
    value: { type: 'string', description: 'Field input containing badges' },
    badgeProps: { description: 'Object containing badge regex, icon & function to format badge-text' }
  },
  args: {
    value: '<%= ivy.log.info() %> noBadge1 #{ data.object.object.demoData }\nnoBadge2 #{ logic.demoLogic } #{expression}',
    badgeProps: badgeProps
  }
});

export const Default = meta.story({
  render: props => <InputBadge {...props} />
});

export const BadgeArea = meta.story({
  render: props => <InputBadgeArea {...props} />
});

export const InputBadgeMessage = meta.story({
  render: props => (
    <BasicField message={{ message: 'this is a message', variant: 'error' }}>
      <InputBadge {...props} />
    </BasicField>
  )
});

Default.test('InputBadge', async ({ canvas }) => {
  await expect(canvas.getByText('<%= ivy.log.info() %>')).toHaveClass(inputBadge);
  await expect(canvas.getByText('demoData')).toHaveClass(inputBadge);
  await expect(canvas.getByText('logic.demoLogic')).toHaveClass(inputBadge);
  await expect(canvas.getByText('noBadge1')).toHaveClass(inputBadgeText);
  const expBadge = canvas.getByText('expression');
  await expect(expBadge).toHaveClass(inputBadge);
  const expBadgeIcon = expBadge.parentElement?.querySelector('i.ivy-start-program');
  await expect(expBadgeIcon).toBeVisible();
});

BadgeArea.test('InputBadgeArea', async ({ canvas }) => {
  await expect(canvas.getByText('<%= ivy.log.info() %>')).toHaveClass(inputBadge);
  await expect(canvas.getByText('demoData')).toHaveClass(inputBadge);
  await expect(canvas.getByText('logic.demoLogic')).toHaveClass(inputBadge);
  await expect(canvas.getByText('noBadge1')).toHaveClass(inputBadgeText);
  await expect(canvas.getAllByRole('row')).toHaveLength(2);
});
