import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { Separator } from '@/components/common/separator/separator';
import { StateDot, type StateDotProps } from '@/components/common/state/state';
import { cn } from '@/utils/class-name';
import type { IvyIcons } from '@axonivy/ui-icons';
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import type { ComponentProps, ReactNode, ReactElement } from 'react';
import {
  inscriptionTabsContent,
  inscriptionTabsContentScrollArea,
  inscriptionTabsRoot,
  inscriptionTabStateDot,
  inscriptionTabsTriggerLabel,
  tabs,
  tabsList,
  tabsListPlaceholder,
  tabsTrigger,
  tabsTriggerContent,
  tabsTriggerSeparator,
  type TabsVariants
} from './tabs.css';

export type TabsProps = ComponentProps<typeof TabsPrimitive.Root> & TabsVariants;

/** Tabs, built with Base UI. */
const Tabs = ({ className, variant, ...props }: TabsProps) => (
  <TabsPrimitive.Root className={cn(className, tabs({ variant }), 'ui-tabs')} {...props} />
);
Tabs.displayName = TabsPrimitive.Root.displayName;

const TabsList = ({ className, activateOnFocus = true, ...props }: ComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List activateOnFocus={activateOnFocus} className={cn(tabsList, className, 'ui-tabs-list')} {...props} />
);
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = ({ className, children, ...props }: ComponentProps<typeof TabsPrimitive.Tab>) => (
  <TabsPrimitive.Tab className={cn(tabsTrigger, className, 'ui-tabs-trigger')} {...props}>
    <Flex className={cn(tabsTriggerContent, 'ui-tabs-trigger-content')} alignItems='center'>
      {children}
    </Flex>
    <Separator decorative orientation='vertical' className={tabsTriggerSeparator} />
  </TabsPrimitive.Tab>
);
TabsTrigger.displayName = TabsPrimitive.Tab.displayName;

const TabsContent = ({ className, asChild, children, ...props }: ComponentProps<typeof TabsPrimitive.Panel> & { asChild?: boolean }) => (
  <TabsPrimitive.Panel
    render={
      asChild
        ? (children as ReactElement)
        : (renderProps, state) => <div {...renderProps} aria-hidden={state.hidden || undefined} />
    }
    className={cn(className, 'ui-tabs-content')}
    {...props}
  >
    {asChild ? undefined : children}
  </TabsPrimitive.Panel>
);
TabsContent.displayName = TabsPrimitive.Panel.displayName;

export type InscriptionTabProps = {
  id: string;
  name: string;
  content: ReactNode;
  icon: IvyIcons;
  state?: StateDotProps;
};

export type BasicInscriptionTabsProps = {
  tabs: InscriptionTabProps[];
  value?: string;
  onChange?: (change: string) => void;
};

const BasicInscriptionTabs = ({ tabs, onChange, value }: BasicInscriptionTabsProps) => (
  <Tabs
    variant='inscription'
    className={cn(inscriptionTabsRoot, 'ui-inscription-tabs')}
    defaultValue={tabs[0]?.id ?? ''}
    value={value}
    onValueChange={onChange}
  >
    <TabsList className={cn('ui-inscription-tabs-list')} data-tabs={tabs.length >= 5 ? 'many' : 'few'}>
      <div className={tabsListPlaceholder} />
      {tabs.map(tab => (
        <TabsTrigger key={tab.id} className='ui-inscription-tabs-trigger' value={tab.id} aria-label={tab.name}>
          {tab.state?.state !== undefined && (
            <StateDot state={tab.state.state} messages={tab.state.messages} size='small' className={inscriptionTabStateDot} />
          )}
          <IvyIcon icon={tab.icon} className='ivy-16' title={tab.name} />
          <div className={inscriptionTabsTriggerLabel} title={tab.name}>
            {tab.name}
          </div>
        </TabsTrigger>
      ))}
      <div className={tabsListPlaceholder} />
    </TabsList>
    {tabs.map(tab => (
      <TabsContent className={cn(inscriptionTabsContent, 'ui-inscription-tabs-content')} key={tab.id} value={tab.id}>
        <Flex direction='column' gap={3} className={inscriptionTabsContentScrollArea}>
          {tab.content}
        </Flex>
      </TabsContent>
    ))}
  </Tabs>
);
BasicInscriptionTabs.displayName = 'BasicInscriptionTabs';

export { BasicInscriptionTabs, Tabs, TabsContent, TabsList, TabsTrigger };
