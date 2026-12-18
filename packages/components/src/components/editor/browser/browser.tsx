import { Button } from '@/components/common/button/button';
import { DialogContent } from '@/components/common/dialog/dialog';
import { BasicCollapsible } from '@/components/common/collapsible/collapsible';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { SearchInput } from '@/components/common/input/input';
import { useTableKeyHandler } from '@/components/common/table/hooks/hooks';
import { MessageRow, SelectRow } from '@/components/common/table/row/row';
import { Table, TableBody, TableCell, TableFooter, TableRow } from '@/components/common/table/table';
import { ExpandableCell } from '@/components/common/table/tree/tree';
import { dataTreeHelper, type DataTableFeatures } from '@/components/common/table/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/common/tabs/tabs';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import { useVirtualizer } from '@tanstack/react-virtual';
import { flexRender, useTable, type ExpandedState, type Row, type RowSelectionState } from '@tanstack/react-table';
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import {
  browserDialog,
  browserLayout,
  browserLoadMoreButton,
  browserLoadMoreCell,
  browserPanel,
  browserTabContent,
  browserTableViewport,
  browserView,
  info
} from './browser.css';

export type BrowserDialogContentProps = ComponentProps<typeof DialogContent>;

const BrowserDialogContent = ({ className, ...props }: BrowserDialogContentProps) => (
  <DialogContent className={cn(browserDialog, className)} {...props} />
);
BrowserDialogContent.displayName = 'BrowserDialogContent';

export { BrowserDialogContent };

export type BrowserNode<TData = unknown> = {
  value: string;
  valueClassName?: string;
  info: string;
  icon?: IvyIcons;
  children: Array<BrowserNode<TData>>;
  data?: TData;
  notSelectable?: boolean;
  isLoaded?: boolean;
};

const { columnHelper, tableOptions } = dataTreeHelper<BrowserNode>();

export const useBrowser = (
  data: Array<BrowserNode>,
  options?: {
    loadChildren?: (row: Row<DataTableFeatures, BrowserNode>) => void;
    initialSearch?: string;
    expandedState?: ExpandedState;
    initialSelecteState?: RowSelectionState;
  }
) => {
  const columns = columnHelper.columns([
    {
      accessorKey: 'value',
      cell: cell => (
        <ExpandableCell
          cell={cell}
          icon={cell.row.original.icon}
          lazy={
            cell.row.original.isLoaded !== undefined && options?.loadChildren !== undefined
              ? { isLoaded: cell.row.original.isLoaded, loadChildren: options.loadChildren }
              : undefined
          }
        >
          <span className={cell.row.original.valueClassName}>{cell.getValue()}</span>
          <span className={info}>{cell.row.original.info}</span>
        </ExpandableCell>
      )
    }
  ]);

  const table = useTable({
    ...tableOptions,
    data,
    columns,
    initialState: {
      expanded: options?.expandedState ?? { 0: true },
      globalFilter: options?.initialSearch ?? '',
      rowSelection: options?.initialSelecteState ?? {}
    },
    globalFilterFn: (row, _columnId, filterValue) => {
      const filter = filterValue.toLowerCase();
      return row.original.value.toLowerCase().includes(filter) || row.original.info.toLowerCase().includes(filter);
    }
  });
  const { handleKeyDown } = useTableKeyHandler({ table, data, options: { lazyLoadChildren: options?.loadChildren } });
  return { table, handleKeyDown };
};

export type BrowserResult<TData = unknown> = {
  value: string;
  data?: TData;
  firstLine?: string;
};

export type Browser = {
  name: string;
  icon: IvyIcons;
  browser: ReturnType<typeof useBrowser> | ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  emptyMessage?: string;
  virtualized?: boolean;
  pagination?: {
    pageSize: number;
    loadMoreLabel?: (visibleRows: number, totalRows: number) => string;
  };
  canApply?: (row?: Row<DataTableFeatures, BrowserNode>) => boolean;
  infoProvider?: (row?: Row<DataTableFeatures, BrowserNode>) => ReactNode;
  applyModifier?: (row?: Row<DataTableFeatures, BrowserNode>) => BrowserResult;
};

type BrowserTableProps = {
  rows: Array<Row<DataTableFeatures, BrowserNode>>;
  visibleRows: Array<Row<DataTableFeatures, BrowserNode>>;
  columnCount: number;
  emptyMessage?: string;
  virtualized?: boolean;
  filterValue: string;
  handleKeyDown: ReturnType<typeof useBrowser>['handleKeyDown'];
  onDoubleClick: (row: Row<DataTableFeatures, BrowserNode>) => void;
  onRevealRow: (index: number) => void;
  pageSize?: number;
  showMoreLabel: string;
  onShowMore: () => void;
};

const BrowserTable = ({
  rows,
  visibleRows,
  columnCount,
  emptyMessage,
  virtualized = false,
  filterValue,
  handleKeyDown,
  onDoubleClick,
  onRevealRow,
  pageSize,
  showMoreLabel,
  onShowMore
}: BrowserTableProps) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pendingScrollIndexRef = useRef<number | undefined>(undefined);
  useEffect(() => {
    pendingScrollIndexRef.current = undefined;
    if (virtualized) {
      viewportRef.current?.scrollTo({ top: 0 });
    }
  }, [filterValue, virtualized]);
  const virtualizer = useVirtualizer({
    count: virtualized ? visibleRows.length : 0,
    getScrollElement: () => viewportRef.current,
    estimateSize: () => 32,
    overscan: 20
  });
  useEffect(() => {
    const index = pendingScrollIndexRef.current;
    if (virtualized && index !== undefined && index < visibleRows.length) {
      virtualizer.scrollToIndex(index, { align: 'auto' });
      pendingScrollIndexRef.current = undefined;
    }
  }, [virtualized, visibleRows.length, virtualizer]);
  const virtualItems = virtualized ? virtualizer.getVirtualItems() : [];
  const topPadding = virtualItems[0]?.start ?? 0;
  const lastVirtualItem = virtualItems.at(-1);
  const bottomPadding = virtualized ? virtualizer.getTotalSize() - (lastVirtualItem?.end ?? 0) : 0;
  const renderedRows = virtualized
    ? virtualItems.flatMap(item => {
        const row = visibleRows[item.index];
        return row ? [{ row, index: item.index }] : [];
      })
    : visibleRows.map((row, index) => ({ row, index }));
  const handleBrowserKeyDown: NonNullable<ComponentProps<typeof Table>['onKeyDown']> = event => {
    handleKeyDown(event, onDoubleClick, row => {
      const index = rows.findIndex(candidate => candidate.id === row.id);
      if (index < 0) {
        return;
      }
      if (index >= visibleRows.length) {
        if (pageSize !== undefined) {
          if (virtualized) {
            pendingScrollIndexRef.current = index;
          }
          onRevealRow(index);
        }
        return;
      }
      if (virtualized) {
        virtualizer.scrollToIndex(index, { align: 'auto' });
      }
    });
  };

  return (
    <div ref={viewportRef} className={browserTableViewport}>
        <Table onKeyDown={handleBrowserKeyDown}>
        <TableBody>
          {rows.length ? (
            <>
              {topPadding > 0 && <VirtualSpacer height={topPadding} columnCount={columnCount} />}
              {renderedRows.map(({ row, index }) =>
                row.original.notSelectable ? (
                  <TableRow key={row.id} vindex={virtualized ? index : undefined}>
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                    ))}
                  </TableRow>
                ) : (
                  <SelectRow
                    key={row.id}
                    row={row}
                    vindex={virtualized ? index : undefined}
                    onDoubleClick={() => onDoubleClick(row)}
                  >
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                    ))}
                  </SelectRow>
                )
              )}
              {bottomPadding > 0 && <VirtualSpacer height={bottomPadding} columnCount={columnCount} />}
            </>
          ) : (
            <MessageRow message={{ message: emptyMessage ?? 'No results', variant: 'info' }} columnCount={columnCount} />
          )}
        </TableBody>
        {pageSize !== undefined && rows.length > visibleRows.length && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={columnCount} className={browserLoadMoreCell}>
                <Button className={browserLoadMoreButton} icon={IvyIcons.Dots} aria-label={showMoreLabel} onClick={onShowMore}>
                  {showMoreLabel}
                </Button>
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </div>
  );
};

const VirtualSpacer = ({ height, columnCount }: { height: number; columnCount: number }) => (
  <TableRow aria-hidden='true' style={{ height }}>
    <TableCell colSpan={columnCount} style={{ height, padding: 0, border: 0 }} />
  </TableRow>
);

const getPageSize = (pagination?: Browser['pagination']): number | undefined => {
  const pageSize = pagination?.pageSize;
  return pageSize !== undefined && Number.isInteger(pageSize) && pageSize > 0 ? pageSize : undefined;
};

export type BrowsersViewProps = {
  browsers: Array<Browser>;
  apply: (browserName: string, result?: BrowserResult) => void;
  options?: {
    applyBtn?: { label?: string; icon?: IvyIcons };
    search?: { placeholder?: string };
    info?: { label?: string; defaultOpen?: boolean };
    cancelBtn?: { label?: string };
  };
};

function isUseBrowserResult(browser: Browser['browser']): browser is ReturnType<typeof useBrowser> {
  return (browser as ReturnType<typeof useBrowser>).table !== undefined;
}

const BrowsersView = ({ browsers, apply, options }: BrowsersViewProps) => {
  const applyButton = options?.applyBtn;
  const [tab, setTab] = useState(browsers[0]?.name ?? '');
  const [visibleRowCount, setVisibleRowCount] = useState(() => getPageSize(browsers[0]?.pagination) ?? Number.MAX_SAFE_INTEGER);
  const selectedRow = () => {
    const browser = browsers.find(b => b.name === tab)?.browser;
    if (browser && isUseBrowserResult(browser)) {
      return browser.table?.getSelectedRowModel().flatRows[0];
    }
    return;
  };
  const infoProvider = (row?: Row<DataTableFeatures, BrowserNode>) => {
    const info = browsers.find(b => b.name === tab)?.infoProvider;
    if (info) {
      return info(row);
    }
    return row?.original.value;
  };
  const activeBrowser = browsers.find(browser => browser.name === tab);
  const activeSelectedRow = selectedRow();
  const changeTab = (name: string) => {
    setTab(name);
    setVisibleRowCount(getPageSize(browsers.find(browser => browser.name === name)?.pagination) ?? Number.MAX_SAFE_INTEGER);
  };
  const applyHandler = (doubleClickRow?: Row<DataTableFeatures, BrowserNode>) => {
    const browser = browsers.find(b => b.name === tab);
    if (!browser) {
      return;
    }
    const row = doubleClickRow ?? selectedRow();
    if (browser.canApply?.(row) === false) {
      return;
    }
    if (!row) {
      if (browser.applyModifier !== undefined) {
        apply(browser.name, browser.applyModifier());
        return;
      }
      return;
    }
    const value = row.original.value;
    const data = row.original.data;
    let result: BrowserResult = { value, data };
    if (browser.applyModifier !== undefined) {
      result = browser.applyModifier(row);
    }
    apply(browser.name, result);
  };
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const timeoutId = setTimeout(() => searchRef.current?.focus(), 0);
    return () => clearTimeout(timeoutId);
  }, []);
  return (
    <Tabs value={tab} onValueChange={changeTab} className={browserView}>
      <Flex direction='column' className={browserLayout}>
        <TabsList>
          {browsers.map(browser => (
            <TabsTrigger key={browser.name} value={browser.name}>
              <IvyIcon icon={browser.icon} />
              {browser.name}
            </TabsTrigger>
          ))}
        </TabsList>

        <Flex direction='column' justifyContent='space-between' className={browserPanel}>
          {browsers.map(({ name, header, footer, emptyMessage, pagination, virtualized, browser }) => {
            const rows = isUseBrowserResult(browser) ? browser.table.getRowModel().rows : [];
            const visibleRows = rows.slice(0, visibleRowCount);
            const pageSize = getPageSize(pagination);
            const showMoreLabel = pagination?.loadMoreLabel?.(visibleRows.length, rows.length) ?? 'Show more';
            const columnCount = isUseBrowserResult(browser) ? browser.table.getVisibleLeafColumns().length : 1;
            return (
              <TabsContent key={name} value={name} asChild>
                <Flex direction='column' className={browserTabContent}>
                  {header}
                  {isUseBrowserResult(browser) ? (
                    <>
                      <SearchInput
                        placeholder={options?.search?.placeholder ?? 'Search'}
                        ref={searchRef}
                        value={browser.table.state.globalFilter}
                        onChange={value => {
                          setVisibleRowCount(pageSize ?? Number.MAX_SAFE_INTEGER);
                          browser.table.setGlobalFilter(value);
                        }}
                      />
                      <BrowserTable
                        rows={rows}
                        visibleRows={visibleRows}
                        columnCount={columnCount}
                        emptyMessage={emptyMessage}
                        virtualized={virtualized}
                        filterValue={browser.table.state.globalFilter}
                        handleKeyDown={browser.handleKeyDown}
                        onDoubleClick={applyHandler}
                        onRevealRow={index => {
                          if (pageSize === undefined || index < visibleRowCount) {
                            return;
                          }
                          const requiredRowCount = Math.ceil((index + 1) / pageSize) * pageSize;
                          setVisibleRowCount(count => Math.max(count, requiredRowCount));
                        }}
                        pageSize={pageSize}
                        showMoreLabel={showMoreLabel}
                        onShowMore={() => {
                          if (pageSize !== undefined) {
                            setVisibleRowCount(count => count + pageSize);
                          }
                        }}
                      />
                    </>
                  ) : (
                    browser
                  )}
                  {footer}
                </Flex>
              </TabsContent>
            );
          })}
          <BasicCollapsible label={options?.info?.label ?? 'Info'} defaultOpen={options?.info?.defaultOpen} style={{ maxHeight: 50 }}>
            {infoProvider(activeSelectedRow)}
          </BasicCollapsible>
          <Flex direction='row' justifyContent='flex-end' gap={2}>
            <Button aria-label={options?.cancelBtn?.label ?? 'Cancel'} onClick={() => apply(tab)} size='large' variant='outline'>
              {options?.cancelBtn?.label ?? 'Cancel'}
            </Button>
            <Button
              aria-label={applyButton?.label ?? 'Apply'}
              icon={applyButton?.icon ?? IvyIcons.Check}
              onClick={() => applyHandler()}
              size='large'
              variant='primary'
              disabled={activeBrowser?.canApply?.(activeSelectedRow) === false}
            >
              {applyButton?.label ?? 'Apply'}
            </Button>
          </Flex>
        </Flex>
      </Flex>
    </Tabs>
  );
};
BrowsersView.displayName = 'BrowsersView';

export { BrowsersView };
