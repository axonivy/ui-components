import preview from '../../../storybook/preview';
import { expect, fn, screen, waitFor } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { BasicCheckbox } from '@/components/common/checkbox/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/common/dialog/dialog';
import { Flex } from '@/components/common/flex/flex';
import { Input, InputGroup } from '@/components/common/input/input';
import { generateConditionString, logicOperators, operators } from '@/components/editor/condition-builder/condition-builder-utils';
import { useConditionBuilder } from '@/components/editor/condition-builder/useConditionBuilder';
import { IvyIcons } from '@axonivy/ui-icons';
import { Popover, PopoverArrow, PopoverContent, PopoverTrigger } from '@/components/common/popover/popover';
import { useState } from 'react';
import { BrowserDialogContent, BrowsersView, useBrowser, type BrowserNode } from './browser';
import { CmsInfoProvider, FunctionInfoProvider } from './browser-info-provider';
import { cmsData, funcData, roleData, useAttrBrowser } from './data';

const meta = preview.meta({
  title: 'Editor/BrowsersView',
  component: BrowsersView,
  argTypes: {
    apply: { control: false },
    browsers: { control: false },
    options: { control: false }
  },
  decorators: [
    Story => (
      <div style={{ display: 'flex', flexDirection: 'column', height: '80vh' }}>
        <Story />
      </div>
    )
  ]
});

type DefaultBrowserProps = {
  applyFn?: (value?: string) => void;
  applyBtn?: { label?: string; icon?: IvyIcons };
  initSearch?: string;
  includeConditionBuilder?: boolean;
};

const DefaultBrowser = ({ applyFn, applyBtn, initSearch, includeConditionBuilder }: DefaultBrowserProps) => {
  const roles = useBrowser(roleData, { initialSearch: initSearch, initialSelecteState: { '0.1': true } });
  const attrs = useAttrBrowser();
  const funcs = useBrowser(funcData);
  const cms = useBrowser(cmsData);

  const condition = useConditionBuilder({
    generateConditionString,
    operators,
    logicOperators,
    argumentInput: (value, onChange) => <DialogBrowserInput value={value} onChange={onChange} />
  });

  return (
    <BrowsersView
      browsers={[
        {
          name: 'Roles',
          icon: IvyIcons.Users,
          browser: roles,
          header: <BasicCheckbox checked={true} label='You can also render a checkbox in the header' />,
          footer: <BasicCheckbox checked={true} label='You can also render a checkbox in the footer' />
        },
        {
          name: 'Attribute',
          icon: IvyIcons.Attribute,
          browser: attrs,
          header: `Info: Lazy loaded row 'requester (User)'`,
          emptyMessage: 'No attributes found'
        },
        {
          name: 'Functions',
          icon: IvyIcons.Function,
          browser: funcs,
          header: 'Info: Lazy loaded info content (1s timeout)',
          infoProvider: row => <FunctionInfoProvider row={row} />,
          applyModifier: row => ({ value: `function: ${row?.original.value}` })
        },
        {
          name: 'CMS',
          icon: IvyIcons.Cms,
          browser: cms,
          header: <CmsHeader />,
          infoProvider: row => <CmsInfoProvider row={row} />,
          applyModifier: row => ({ value: `<%= ivy.co('${row?.original.value}') %>` })
        },
        ...(includeConditionBuilder ? [condition] : [])
      ]}
      apply={(browserName, result) => {
        if (applyFn) applyFn(result?.value);
        else if (result) alert(`Browser '${browserName}' apply: ${result.value}`);
      }}
      options={{ applyBtn }}
    />
  );
};

const CmsHeader = () => {
  const [popoverOpen, setPopoverOpen] = useState(false);

  return (
    <Flex direction='row' justifyContent='space-between' alignItems='center'>
      Info: More info content (with language details) / value modified with macro tags
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button icon={IvyIcons.Dots} aria-label='CMS-Quickaction' title='CMS-Quickaction' />
        </PopoverTrigger>
        <PopoverContent sideOffset={12} collisionPadding={5}>
          <Flex direction='column' gap={2}>
            <Button
              icon={IvyIcons.Process}
              aria-label={`CMS-Quickaction-local`}
              title={`Create content object: 'Dialogs/Bla' value: bla`}
              onClick={() => setPopoverOpen(false)}
            >
              Add to local CMS
            </Button>
            <Button
              icon={IvyIcons.Process}
              aria-label={`CMS-Quickaction-global`}
              title={`Create content object: 'Labels/Bla' value: bla`}
              onClick={() => setPopoverOpen(false)}
            >
              Add to global CMS
            </Button>
          </Flex>
          <PopoverArrow />
        </PopoverContent>
      </Popover>
    </Flex>
  );
};

export const Default = meta.story({
  render: () => <DefaultBrowser includeConditionBuilder={true} />
});

const paginationData: Array<BrowserNode> = ['Page Item 1', 'Page Item 2', 'Page Item 3', 'Page Item 4', 'Other Entry'].map(value => ({
  value,
  info: 'Function',
  children: []
}));

const PaginationBrowser = () => {
  const functions = useBrowser(paginationData);
  const other = useBrowser([
    { value: 'Other 1', info: 'Function', children: [] },
    { value: 'Other 2', info: 'Function', children: [] },
    { value: 'Other 3', info: 'Function', children: [] }
  ]);
  const fractional = useBrowser(paginationData);
  const [appliedValue, setAppliedValue] = useState('');
  return (
    <>
      <BrowsersView
        browsers={[
          {
            name: 'Paginated',
            icon: IvyIcons.Function,
            browser: functions,
            pagination: {
              pageSize: 2,
              loadMoreLabel: (visibleRows, totalRows) => `Load more (${visibleRows}/${totalRows})`
            }
          },
          {
            name: 'Unpaginated',
            icon: IvyIcons.Cms,
            browser: other,
            pagination: { pageSize: 0 }
          },
          {
            name: 'Fractional',
            icon: IvyIcons.Function,
            browser: fractional,
            pagination: { pageSize: 1.5 }
          }
        ]}
        apply={(_browserName, result) => setAppliedValue(result?.value ?? '')}
      />
      <div role='status' aria-label='Applied value'>
        {appliedValue}
      </div>
    </>
  );
};

export const Pagination = meta.story({
  render: () => <PaginationBrowser />
});

Pagination.test('supports pagination and filtering', async ({ canvas, userEvent }) => {
  await expect(canvas.getByText('Page Item 1')).toBeVisible();
  await expect(canvas.getByText('Page Item 2')).toBeVisible();
  await expect(canvas.queryByText('Page Item 3')).not.toBeInTheDocument();
  await expect(canvas.getByRole('button', { name: 'Load more (2/5)' })).toBeVisible();

  await userEvent.click(canvas.getByRole('button', { name: 'Load more (2/5)' }));
  await expect(canvas.getByText('Page Item 4')).toBeVisible();
  await expect(canvas.getByRole('button', { name: 'Load more (4/5)' })).toBeVisible();

  const search = canvas.getByRole('textbox');
  await userEvent.type(search, 'Page Item');
  await expect(canvas.getByRole('button', { name: 'Load more (2/4)' })).toBeVisible();
  await expect(canvas.queryByText('Page Item 3')).not.toBeInTheDocument();

  await userEvent.clear(search);
  await expect(canvas.getByRole('button', { name: 'Load more (2/5)' })).toBeVisible();
  await userEvent.click(canvas.getByRole('button', { name: 'Load more (2/5)' }));
  await userEvent.click(canvas.getByRole('tab', { name: 'Unpaginated' }));
  await expect(canvas.getByText('Other 3')).toBeVisible();
  await expect(canvas.queryByRole('button', { name: /Load more/ })).not.toBeInTheDocument();

  await userEvent.click(canvas.getByRole('tab', { name: 'Fractional' }));
  await expect(canvas.getByText('Other Entry')).toBeVisible();
  await expect(canvas.queryByRole('button', { name: /Load more/ })).not.toBeInTheDocument();

  await userEvent.click(canvas.getByRole('tab', { name: 'Paginated' }));
  await expect(canvas.queryByText('Page Item 3')).not.toBeInTheDocument();
  await expect(canvas.getByRole('button', { name: 'Load more (2/5)' })).toBeVisible();
});

Pagination.test('supports keyboard navigation across pages', async ({ canvas, userEvent }) => {
  const table = canvas.getByRole('table');
  table.focus();
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
  const selectedRow = await canvas.findByRole('row', { name: 'Page Item 3 Function' });
  await expect(selectedRow).toHaveAttribute('data-state', 'selected');
  await userEvent.keyboard('{Enter}');
  await expect(canvas.getByRole('status', { name: 'Applied value' })).toHaveTextContent('Page Item 3');
});

const virtualizedData: Array<BrowserNode> = Array.from({ length: 500 }, (_, index) => ({
  value: `Virtual Item ${index + 1}`,
  info: 'Function',
  children: []
}));

const VirtualizedBrowser = () => {
  const browser = useBrowser(virtualizedData);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 500 }}>
      <BrowsersView browsers={[{ name: 'Virtualized', icon: IvyIcons.Function, browser, virtualized: true }]} apply={() => {}} />
    </div>
  );
};

export const Virtualized = meta.story({
  render: () => <VirtualizedBrowser />
});

Virtualized.test('renders, navigates, scrolls, and filters virtualized rows', async ({ canvas, userEvent }) => {
  await expect(canvas.getByText('Virtual Item 1')).toBeVisible();
  await expect(canvas.queryByText('Virtual Item 500')).not.toBeInTheDocument();
  expect(canvas.getAllByRole('row').length).toBeLessThan(virtualizedData.length);

  const table = canvas.getByRole('table');
  table.focus();
  for (let index = 0; index < 80; index++) {
    await userEvent.keyboard('{ArrowDown}');
  }
  const selectedRow = await canvas.findByRole('row', { name: 'Virtual Item 80 Function' });
  await expect(selectedRow).toHaveAttribute('data-state', 'selected');

  const viewport = canvas.getByRole('table').parentElement?.parentElement;
  if (viewport === null || viewport === undefined) {
    throw new Error('Browser table viewport not found');
  }
  viewport.scrollTop = viewport.scrollHeight;
  viewport.dispatchEvent(new Event('scroll'));
  await waitFor(() => expect(canvas.getByText('Virtual Item 500')).toBeVisible());

  await userEvent.type(canvas.getByRole('textbox'), 'Virtual Item 1');
  await expect(canvas.getByText('Virtual Item 1')).toBeVisible();
});

const DeprecatedValueBrowser = () => {
  const properties = useBrowser([
    {
      value: 'legacy.property',
      valueClassName: 'line-through',
      info: 'Deprecated property',
      children: []
    }
  ]);
  return (
    <BrowsersView
      browsers={[{ name: 'Properties', icon: IvyIcons.ChangeType, browser: properties }]}
      apply={() => {}}
      options={{ info: { label: 'Info' } }}
    />
  );
};

export const DeprecatedValue = meta.story({
  name: 'Deprecated value',
  render: () => <DeprecatedValueBrowser />
});

DeprecatedValue.test('renders a deprecated browser value with a strikethrough', async ({ canvas, userEvent }) => {
  const value = canvas.getByText('legacy.property');
  await expect(value).toHaveClass('line-through');
  await userEvent.click(canvas.getByRole('row', { name: 'legacy.property Deprecated property' }));
  await expect(canvas.getByRole('row', { name: 'legacy.property Deprecated property' })).toHaveAttribute('data-state', 'selected');
});

const DialogBrowserInput = ({
  value,
  onChange,
  includeConditionBuilder
}: {
  value: string;
  onChange: (change: string) => void;
  includeConditionBuilder?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <InputGroup style={{ flex: '1' }}>
        <Input value={value} onChange={e => onChange(e.target.value)} />
        <DialogTrigger asChild>
          <Button icon={IvyIcons.ListSearch} aria-label='Browser' />
        </DialogTrigger>
      </InputGroup>
      <BrowserDialogContent>
        <DefaultBrowser
          applyFn={value => {
            if (value) onChange(value);
            setOpen(false);
          }}
          initSearch={value}
          includeConditionBuilder={includeConditionBuilder}
        />
      </BrowserDialogContent>
    </Dialog>
  );
};

export const DialogBrowser = meta.story({
  render: () => {
    const [input, setInput] = useState('');
    return <DialogBrowserInput value={input} onChange={setInput} />;
  }
});

export const DialogBrowserWithTitle = meta.story({
  render: () => {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <InputGroup>
          <Input value={input} onChange={e => setInput(e.target.value)} />
          <DialogTrigger asChild>
            <Button icon={IvyIcons.ListSearch} aria-label='Browser' />
          </DialogTrigger>
        </InputGroup>
        <BrowserDialogContent>
          <DialogHeader>
            <DialogTitle>Choose a browser...</DialogTitle>
          </DialogHeader>
          <DefaultBrowser
            applyFn={value => {
              if (value) setInput(value);
              setOpen(false);
            }}
            applyBtn={{ label: 'Import', icon: IvyIcons.Download }}
          />
        </BrowserDialogContent>
      </Dialog>
    );
  }
});

Default.test(
  'apply',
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
    await userEvent.click(requireElement(canvas.getAllByRole('row')[2]));
    await userEvent.click(canvas.getByRole('button', { name: 'Apply' }));
    await expect(window.alert).toHaveBeenCalledWith(`Browser 'Roles' apply: Teamleader`);
  }
);

Default.test(
  'double click',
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
    await userEvent.dblClick(requireElement(canvas.getAllByRole('row')[0]));
    await expect(window.alert).toHaveBeenCalledWith(`Browser 'Roles' apply: Everybody`);
  }
);

Default.test(
  'apply modifier',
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
    await userEvent.click(canvas.getByRole('tab', { name: 'CMS' }));
    await userEvent.dblClick(canvas.getByRole('row', { name: 'Emails FOLDER' }));
    await expect(window.alert).toHaveBeenCalledWith(`Browser 'CMS' apply: <%= ivy.co('Emails') %>`);
  }
);

Default.test('info provider', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Info' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('Teamleader');

  await userEvent.click(canvas.getByRole('row', { name: 'Teamleader All teamleaders' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('Teamleader');

  await userEvent.click(canvas.getByRole('tab', { name: 'Attribute' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('');

  await userEvent.click(canvas.getByRole('row', { name: 'out ProcurementRequest' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('out');

  await userEvent.click(canvas.getByRole('tab', { name: 'Roles' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('Teamleader');
});

Default.test('info provider - more data', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('tab', { name: 'CMS' }));
  await userEvent.click(canvas.getByRole('button', { name: 'Info' }));
  await userEvent.click(requireElement(canvas.getAllByRole('button', { name: 'Expand row' })[0]));
  await userEvent.click(canvas.getByRole('row', { name: 'accepted STRING' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('acceptedde: akzeptierten: accepted');
});

Default.test('info provider - lazy loaded', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('tab', { name: 'Functions' }));
  await userEvent.click(canvas.getByRole('button', { name: 'Info' }));
  await userEvent.click(canvas.getByRole('row', { name: 'wf IWorkflowContext' }));
  await expect(canvas.getByRole('region')).toHaveTextContent('Loading javaDoc from backend...');
  await waitFor(async () => expect(canvas.getByRole('region')).toHaveTextContent('wfGets the data from bla... Returns: IWorkflowContext'), {
    timeout: 3000
  });
});

Default.test('header', async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole('checkbox', { name: 'You can also render a checkbox in the header' })).toBeVisible();
  await userEvent.click(canvas.getByRole('tab', { name: 'Attribute' }));
  await expect(canvas.queryByRole('checkbox')).not.toBeInTheDocument();
  await expect(canvas.getByText(`Info: Lazy loaded row 'requester (User)'`)).toBeInTheDocument();
});

Default.test('footer', async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole('checkbox', { name: 'You can also render a checkbox in the footer' })).toBeVisible();
  await userEvent.click(canvas.getByRole('tab', { name: 'Attribute' }));
  await expect(canvas.queryByRole('checkbox')).not.toBeInTheDocument();
});

Default.test('filter on different browsers', async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole('row')).toHaveLength(4);
  await userEvent.type(canvas.getByRole('textbox'), 'team');
  await expect(canvas.getAllByRole('row')).toHaveLength(3);

  await userEvent.click(canvas.getByRole('tab', { name: 'Attribute' }));
  await expect(canvas.getByRole('textbox')).toHaveValue('');
  await expect(canvas.getAllByRole('row')).toHaveLength(2);

  await userEvent.type(canvas.getByRole('textbox'), 'asdf');
  await expect(canvas.getAllByRole('row')).toHaveLength(1);
  await expect(canvas.getAllByRole('row')[0]).toHaveTextContent('No attributes found');

  await userEvent.click(canvas.getByRole('tab', { name: 'Roles' }));
  await expect(canvas.getByRole('textbox')).toHaveValue('team');
  await expect(canvas.getAllByRole('row')).toHaveLength(3);

  await userEvent.type(canvas.getByRole('textbox'), 'asdf');
  await expect(canvas.getAllByRole('row')).toHaveLength(1);
  await expect(canvas.getAllByRole('row')[0]).toHaveTextContent('No results');
});

DialogBrowser.test('dialog', async ({ canvas, userEvent }) => {
  await expect(screen.getByRole('textbox')).toHaveValue('');
  await userEvent.click(screen.getByRole('button', { name: 'Browser' }));
  await userEvent.click(requireElement(screen.getAllByRole('row')[2]));
  await userEvent.click(screen.getByRole('button', { name: 'Apply' }));
  await expect(await canvas.findByRole('textbox')).toHaveValue('Teamleader');
});

DialogBrowser.test('dialog with initial search', async ({ canvas, userEvent }) => {
  await userEvent.type(screen.getByRole('textbox'), 'team');
  await userEvent.click(screen.getByRole('button', { name: 'Browser' }));
  await expect(screen.getAllByRole('row')).toHaveLength(3);

  await userEvent.dblClick(requireElement(screen.getAllByRole('row')[2]));
  await expect(await canvas.findByRole('textbox')).toHaveValue('Teamleader');
});

DialogBrowserWithTitle.test('dialog title', async ({ userEvent }) => {
  await userEvent.click(screen.getByRole('button', { name: 'Browser' }));
  await expect(screen.getByRole('dialog')).toBeInTheDocument();
  await expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Choose a browser...');
});

DialogBrowser.test(
  'auto focus works in nested dialog browser',
  {
    decorators: [
      Story => (
        <Dialog>
          <DialogTrigger>Open Dialog</DialogTrigger>
          <DialogContent>
            <Story />
          </DialogContent>
        </Dialog>
      )
    ]
  },
  async ({ userEvent }) => {
    await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
    await userEvent.click(screen.getByRole('button', { name: 'Browser' }));
    await expect(screen.getByRole('textbox')).toHaveFocus();
    await userEvent.tab();
    await userEvent.keyboard('[ArrowDown]');
    await expect(screen.getByRole('textbox')).not.toHaveFocus();
  }
);

function requireElement(element: HTMLElement | undefined) {
  if (!element) throw new Error('Expected element to exist');
  return element;
}
