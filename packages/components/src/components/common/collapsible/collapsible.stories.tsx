import preview from '../../../storybook/preview';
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
        <div>@radix-ui/colors</div>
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
          <div>@radix-ui/colors</div>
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
          <div>@radix-ui/colors</div>
          <div>@stitches/react</div>
        </CollapsibleContent>
      </Collapsible>
    );
  }
});

export const Basic = meta.type<{ args: Pick<BasicCollapsibleProps, 'open' | 'state' | 'controls'> }>().story({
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
