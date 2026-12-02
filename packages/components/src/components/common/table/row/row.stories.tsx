import preview from '../../../../storybook/preview';
import { expect } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { useMultiSelectRow, useTableKeyHandler } from '@/components/common/table/hooks/hooks';
import { dataTableHelper, resetAndSetRowSelection } from '@/components/common/table/utils';
import { arraymove, arrayMoveMultiple, indexOf } from '@/utils/array';
import { flexRender, useTable } from '@tanstack/react-table';
import { useEffect, useState } from 'react';
import { Fragment } from 'react/jsx-runtime';
import { tableData, type Payment } from '../data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table';
import { MessageRow, ReorderHandleWrapper, ReorderRow, SelectRow } from './row';

const meta = preview.meta({
  title: 'Common/Table/Row',
  component: Table
});

const { columnHelper, tableOptions } = dataTableHelper<Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor('status', {
    header: () => <span>Status</span>,
    cell: ({ row }) => <div>{row.getValue('status')}</div>,
    minSize: 50
  }),
  columnHelper.accessor('email', {
    header: () => <span>Email</span>,
    cell: ({ row }) => <div>{row.getValue('email')}</div>
  }),
  columnHelper.accessor('amount', {
    header: () => <span>Amount</span>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));

      // Format the amount as a dollar amount
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(amount);

      return <div>{formatted}</div>;
    }
  })
]);

export const Select = meta.type<{ args: { enableMultiRowSelection: boolean } }>().story({
  args: {
    enableMultiRowSelection: false
  },
  render: ({ enableMultiRowSelection }) => {
    const [payment, setPayment] = useState<Payment>();
    const table = useTable({
      ...tableOptions,
      enableMultiRowSelection,
      data: tableData,
      columns
    });

    useEffect(() => {
      const subscription = table.atoms.rowSelection.subscribe(() => setPayment(table.getSelectedRowModel().flatRows.at(0)?.original));
      return () => subscription.unsubscribe();
    }, [table]);

    const { handleKeyDown } = useTableKeyHandler({ table, data: tableData });

    return (
      <>
        <Table onKeyDown={handleKeyDown}>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} onClick={() => table.setRowSelection({})}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map(row => (
              <SelectRow key={row.id} row={row} onDoubleClick={() => alert(`Double click on row: ${row.id}`)}>
                {row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
              </SelectRow>
            ))}
          </TableBody>
        </Table>
        <div title='selected-row'>Selected Row: {payment ? payment.email : ''}</div>
      </>
    );
  }
});

export const Message = meta.story({
  render: () => {
    const table = useTable({
      ...tableOptions,
      data: tableData,
      columns
    });
    return (
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row, index) => (
            <Fragment key={row.id}>
              {/* TODO: change row border color to message variant color */}
              <TableRow>
                {row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
              </TableRow>
              <MessageRow
                message={
                  index === 2
                    ? {
                        message:
                          'This is an error: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                        variant: 'error'
                      }
                    : undefined
                }
                singleLine={false}
                columnCount={columns.length}
              />
              <MessageRow
                message={
                  index === 5
                    ? {
                        message:
                          'This is an warning: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                        variant: 'warning'
                      }
                    : undefined
                }
                columnCount={columns.length}
              />
            </Fragment>
          ))}
        </TableBody>
      </Table>
    );
  }
});

export const Reorder = meta.story({
  render: () => {
    const [data, setData] = useState(tableData);
    const updateDataArray = (fromIndex: number[], toIndex: number, data: Payment[]) => {
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      arraymove(data, fromIndex[0]!, toIndex);
      setData([...data]);
    };
    const updateOrder = (moveId: string, targetId: string) => {
      const fromIndex = indexOf(data, obj => obj.id === moveId);
      const toIndex = indexOf(data, obj => obj.id === targetId);
      updateDataArray([fromIndex], toIndex, data);
    };
    const reorderColumns = columnHelper.columns([
      columnHelper.accessor('status', {
        header: () => <span>Status</span>,
        cell: ({ row }) => <div>{row.getValue('status')}</div>,
        minSize: 50
      }),
      columnHelper.accessor('email', {
        header: () => <span>Email</span>,
        cell: ({ row }) => (
          <ReorderHandleWrapper>
            <div>{row.getValue('email')}</div>
          </ReorderHandleWrapper>
        )
      })
    ]);
    const table = useTable({
      ...tableOptions,
      data,
      columns: reorderColumns
    });
    const { handleKeyDown } = useTableKeyHandler({
      table,
      data,
      options: { reorder: { updateOrder: updateDataArray, getRowId: row => row.id } }
    });

    return (
      <Table onKeyDown={handleKeyDown}>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map(row => (
            <ReorderRow key={row.id} row={row} id={row.original.id} updateOrder={updateOrder}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id} onClick={() => table.options.meta?.updateData(row.id, cell.column.id, cell.getValue() + '1')}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </ReorderRow>
          ))}
        </TableBody>
      </Table>
    );
  }
});

export const MultiSelectWithReorder = meta.story({
  render: () => {
    const [data, setData] = useState(() => structuredClone(tableData));

    const reorderColumns = columnHelper.columns([
      columnHelper.accessor('status', {
        header: () => <span>Status</span>,
        cell: ({ row }) => <div>{row.getValue('status')}</div>,
        minSize: 50
      }),
      columnHelper.accessor('email', {
        header: () => <span>Email</span>,
        cell: ({ row }) => (
          <ReorderHandleWrapper>
            <div>{row.getValue('email')}</div>
          </ReorderHandleWrapper>
        )
      })
    ]);
    const table = useTable({
      ...tableOptions,
      data,
      columns: reorderColumns,
      enableMultiRowSelection: true
    });
    const { handleMultiSelectOnRow } = useMultiSelectRow(table);
    const updateDataArray = (moveIndexes: number[], toIndex: number, data: Payment[]) => {
      arrayMoveMultiple(data, moveIndexes, toIndex);
      setData([...data]);
    };
    const updateOrder = (moveId: string, targetId: string) => {
      const selectedRows = table.getSelectedRowModel().flatRows.map(r => r.original.id);
      const moveIds = selectedRows.length > 1 ? selectedRows : [moveId];
      const moveIndexes = moveIds.map(moveId => indexOf(data, obj => obj.id === moveId));
      const toIndex = indexOf(data, obj => obj.id === targetId);
      const newData = structuredClone(data);
      updateDataArray(moveIndexes, toIndex, newData);
      resetAndSetRowSelection(table, newData, moveIds, row => row.id);
    };
    const { handleKeyDown } = useTableKeyHandler({
      table,
      data,
      options: {
        multiSelect: true,
        reorder: { updateOrder: updateDataArray, getRowId: row => row.id },
        resetSelectionOnTab: true,
        resetSelectionOnEscape: true
      }
    });

    return (
      <Table onKeyDown={handleKeyDown}>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map(row => (
            <ReorderRow
              key={row.id}
              row={row}
              id={row.original.id}
              updateOrder={updateOrder}
              onDrag={!row.getIsSelected() ? () => table.resetRowSelection() : undefined}
              onClick={event => handleMultiSelectOnRow(row, event)}
            >
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id} onClick={() => table.options.meta?.updateData(row.id, cell.column.id, cell.getValue() + '1')}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </ReorderRow>
          ))}
        </TableBody>
      </Table>
    );
  }
});

Select.test('select', async ({ canvas, userEvent }) => {
  const row = canvas.getAllByRole('row')[1];
  await expect(row).toHaveAttribute('data-state', 'unselected');
  await expect(canvas.getByTitle('selected-row')).not.toHaveTextContent('Selected Row: ken99@yahoo.com');
  await userEvent.click(requireElement(row));
  await expect(row).toHaveAttribute('data-state', 'selected');
  await expect(canvas.getByTitle('selected-row')).toHaveTextContent('Selected Row: ken99@yahoo.com');
});

MultiSelectWithReorder.test('ctrl select', async ({ canvas, userEvent }) => {
  const rows = canvas.getAllByRole('row');
  await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[3]).toHaveAttribute('data-state', 'unselected');
  await userEvent.click(requireElement(rows[1]));
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');

  await userEvent.keyboard('[ControlLeft>]');
  await userEvent.click(requireElement(rows[3]));

  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[3]).toHaveAttribute('data-state', 'selected');
});

MultiSelectWithReorder.test('shift select', async ({ canvas, userEvent }) => {
  const rows = canvas.getAllByRole('row');
  await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[3]).toHaveAttribute('data-state', 'unselected');
  await userEvent.click(requireElement(rows[1]));
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');

  await userEvent.keyboard('[ShiftLeft>]');
  await userEvent.click(requireElement(rows[3]));

  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'selected');
  await expect(rows[3]).toHaveAttribute('data-state', 'selected');

  await userEvent.click(requireElement(rows[2]));
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'selected');
  await expect(rows[3]).toHaveAttribute('data-state', 'unselected');
});

MultiSelectWithReorder.test('ctrl+shift select', async ({ canvas, userEvent }) => {
  const rows = canvas.getAllByRole('row');
  await userEvent.click(requireElement(rows[1]));
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');

  await userEvent.keyboard('[ControlLeft>]');
  await userEvent.click(requireElement(rows[3]));
  await expect(rows[3]).toHaveAttribute('data-state', 'selected');

  await userEvent.keyboard('[ShiftLeft>]');
  await userEvent.click(requireElement(rows[5]));

  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[3]).toHaveAttribute('data-state', 'selected');
  await expect(rows[4]).toHaveAttribute('data-state', 'selected');
  await expect(rows[5]).toHaveAttribute('data-state', 'selected');

  await userEvent.click(requireElement(rows[4]));

  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[3]).toHaveAttribute('data-state', 'selected');
  await expect(rows[4]).toHaveAttribute('data-state', 'selected');
  await expect(rows[5]).toHaveAttribute('data-state', 'selected');
});

MultiSelectWithReorder.test('keyboard select', async ({ canvas, userEvent }) => {
  const rows = canvas.getAllByRole('row');
  await userEvent.keyboard('[Tab]');
  await userEvent.keyboard('[ArrowDown]');
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  await userEvent.keyboard('[ArrowDown]');
  await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[2]).toHaveAttribute('data-state', 'selected');
});

MultiSelectWithReorder.test('keyboard shift select', async ({ canvas, userEvent }) => {
  const rows = canvas.getAllByRole('row');
  await userEvent.keyboard('[Tab]');
  await userEvent.keyboard('[ArrowDown]');
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  await userEvent.keyboard('[ShiftLeft>][ArrowDown]');
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'selected');
});

MultiSelectWithReorder.test('keyboard alt reorder', async ({ canvas, userEvent }) => {
  const rows = canvas.getAllByRole('row');
  await userEvent.keyboard('[Tab]');
  await userEvent.keyboard('[ArrowDown]');
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[1]).toHaveTextContent('successken99@yahoo.com');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[2]).toHaveTextContent('successAbe45@gmail.com');
  await userEvent.keyboard('[AltLeft>][ArrowDown]');
  await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[1]).toHaveTextContent('successAbe45@gmail.com');
  await expect(rows[2]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveTextContent('successken99@yahoo.com');
});

MultiSelectWithReorder.test(
  'keyboard alt reorder disabled when readonly',
  {
    decorators: [
      Story => (
        <ReadonlyProvider readonly>
          <Story />
        </ReadonlyProvider>
      )
    ]
  },
  async ({ canvas, userEvent }) => {
    const rows = canvas.getAllByRole('row');
    await userEvent.keyboard('[Tab]');
    await userEvent.keyboard('[ArrowDown]');
    await expect(rows[1]).toHaveAttribute('data-state', 'selected');
    await expect(rows[1]).toHaveTextContent('successken99@yahoo.com');
    await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
    await expect(rows[2]).toHaveTextContent('successAbe45@gmail.com');
    await userEvent.keyboard('[AltLeft>][ArrowDown]');
    await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
    await expect(rows[1]).toHaveTextContent('successken99@yahoo.com');
    await expect(rows[2]).toHaveAttribute('data-state', 'selected');
    await expect(rows[2]).toHaveTextContent('successAbe45@gmail.com');
  }
);

Message.test('message', async ({ canvas }) => {
  const row = canvas.getAllByRole('row')[4];
  await expect(row).toHaveClass('ui-message-row');
  await expect(row).toHaveTextContent('This is an error');
});

Reorder.test('reorder', async ({ canvas }) => {
  const row = canvas.getAllByRole('row')[1];
  await expect(row).toHaveAttribute('draggable', 'true');
  await expect(row).toHaveAttribute('data-drag-state', 'false');
  await expect(row).toHaveAttribute('data-drop-target-state', 'false');
});

Reorder.test(
  'reorder disabled when readonly',
  {
    decorators: [
      Story => (
        <ReadonlyProvider readonly>
          <Story />
        </ReadonlyProvider>
      )
    ]
  },
  async ({ canvas }) => {
    const row = canvas.getAllByRole('row')[1];
    await expect(row).not.toHaveAttribute('draggable', 'true');
    await expect(row).not.toHaveAttribute('data-drag-state', 'false');
    await expect(row).not.toHaveAttribute('data-drop-target-state', 'false');
  }
);

function requireElement(element: HTMLElement | undefined) {
  if (!element) throw new Error('Expected element to exist');
  return element;
}
