import preview from '../../../../storybook/preview';
import { expect, type within } from 'storybook/test';
import { Flex } from '@/components/common/flex/flex';
import { MessageRow } from '@/components/common/table/row/row';
import { dataTableHelper } from '@/components/common/table/utils';
import { flexRender, useTable } from '@tanstack/react-table';
import { tableData, type Payment } from '../data';
import { Table, TableBody, TableCell, TableRow } from '../table';
import { SortableHeader, TableGlobalFilter, TableResizableHeader } from './header';

const meta = preview.meta({
  title: 'Common/Table/Header',
  component: Table
});

const { columnHelper, tableOptions } = dataTableHelper<Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor('status', {
    header: ({ column }) => <SortableHeader column={column} name='Status' />,
    cell: ({ row }) => <div>{row.getValue('status')}</div>,
    minSize: 50
  }),
  columnHelper.accessor('email', {
    header: ({ column }) => <SortableHeader column={column} name='Email' />,
    cell: ({ row }) => <div>{row.getValue('email')}</div>
  }),
  columnHelper.accessor('amount', {
    header: ({ column }) => <SortableHeader column={column} name='Amount' />,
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

function DataTableDemo() {
  const table = useTable({
    ...tableOptions,
    data: tableData,
    columns,
    columnResizeMode: 'onChange'
  });

  return (
    <Flex direction='column' gap={1}>
      <TableGlobalFilter table={table} />
      <Table>
        <TableResizableHeader headerGroups={table.getHeaderGroups()} />
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map(row => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <MessageRow message={{ message: 'No results', variant: 'info' }} columnCount={columns.length} />
          )}
        </TableBody>
      </Table>
    </Flex>
  );
}

export const FilterResizeSortTable = meta.story({
  render: () => <DataTableDemo />
});

FilterResizeSortTable.test('filter', async ({ canvas, userEvent }) => {
  const search = canvas.getByRole('textbox');
  await expect(canvas.getAllByRole('row')).toHaveLength(9);

  await userEvent.type(search, 'success');
  await expect(canvas.getAllByRole('row')).toHaveLength(4);

  await userEvent.clear(search);
  await userEvent.type(search, 'ken');
  await expect(canvas.getAllByRole('row')).toHaveLength(2);

  await userEvent.clear(search);
  await userEvent.type(search, '3');
  await expect(canvas.getAllByRole('row')).toHaveLength(4);
});

FilterResizeSortTable.test('no results', async ({ canvas, userEvent }) => {
  const search = canvas.getByRole('textbox');
  await userEvent.type(search, 'adsf');
  await expect(canvas.getAllByRole('row')).toHaveLength(2);
  await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('No results');
});

FilterResizeSortTable.test('sort', async ({ canvas, userEvent }) => {
  await expectSort(canvas, ['Status', 'success', 'success', 'processing', 'success', 'failed', 'pending', 'processing', 'NaN']);
  const statusSort = canvas.getByRole('button', { name: 'Sort by Status' });
  await userEvent.click(statusSort);
  await expectSort(canvas, ['Status', 'failed', 'pending', 'processing', 'processing', 'success', 'success', 'success', 'NaN']);
  await userEvent.click(statusSort);
  await expectSort(canvas, ['Status', 'NaN', 'success', 'success', 'success', 'processing', 'processing', 'pending', 'failed']);

  const emailSort = canvas.getByRole('button', { name: 'Sort by Email' });
  await userEvent.click(emailSort);
  await expectSort(canvas, ['Email', 'Abe', 'Monserrat', 'Silas', 'carmella', 'hans', 'ken', 'lukas', 'NaN']);
  await userEvent.click(emailSort);
  await expectSort(canvas, ['Email', 'NaN', 'lukas', 'ken', 'hans', 'carmella', 'Silas', 'Monserrat', 'Abe']);
});

const expectSort = async (canvas: Pick<ReturnType<typeof within>, 'getAllByRole'>, textContent: string[]) => {
  const rows = canvas.getAllByRole('row');
  await expect(rows).toHaveLength(textContent.length);
  for (const [index, text] of textContent.entries()) {
    await expect(rows[index]).toHaveTextContent(text);
  }
};
