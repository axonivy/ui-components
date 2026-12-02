import preview from '../../../../storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { BasicField } from '@/components/common/field/field';
import { dataTableHelper, deleteAllSelectedRows } from '@/components/common/table/utils';
import { IvyIcons } from '@axonivy/ui-icons';
import { flexRender, useTable } from '@tanstack/react-table';
import { useState } from 'react';
import { tableData, type Payment } from '../data';
import { SelectRow } from '../row/row';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table';
import { TableAddRow } from './footer';

interface TableStoryProps {
  enableMultiselect: boolean;
}

const meta = preview.type<{ args: TableStoryProps }>().meta({
  title: 'Common/Table/Footer',
  component: AddRemoveTableDemo,
  argTypes: {
    enableMultiselect: {
      control: 'boolean',
      description: 'Toggle for enabling or disabling multi-select'
    }
  },
  args: {
    enableMultiselect: false
  }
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

function AddRemoveTableDemo({ enableMultiselect }: { enableMultiselect: boolean }) {
  const [data, setData] = useState(tableData);

  const addRow = () => {
    const newData = [...data];
    newData.push({ id: 'new', amount: '0', email: '', status: 'pending' });
    setData(newData);
  };

  const removeRow = () => {
    const { newData } = deleteAllSelectedRows(table, data);
    setData(newData);
  };

  const table = useTable({
    ...tableOptions,
    enableMultiRowSelection: enableMultiselect,
    data,
    columns
  });

  return (
    <BasicField
      label='Table'
      control={table.getSelectedRowModel().rows.length > 0 && <Button icon={IvyIcons.Trash} aria-label='Remove row' onClick={removeRow} />}
    >
      <Table>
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
            <SelectRow key={row.id} row={row}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </SelectRow>
          ))}
        </TableBody>
      </Table>
      <TableAddRow addRow={addRow} />
    </BasicField>
  );
}

export const AddRemove = meta.story({
  render: args => <AddRemoveTableDemo enableMultiselect={args.enableMultiselect} />
});

AddRemove.test('add', async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole('row')).toHaveLength(9);
  await expect(canvas.queryByRole('button', { name: 'Remove row' })).not.toBeInTheDocument();

  await userEvent.click(canvas.getByRole('button', { name: 'Add row' }));
  await expect(canvas.getAllByRole('row')).toHaveLength(10);
});

AddRemove.test('remove', async ({ canvas, userEvent }) => {
  await expect(canvas.queryByRole('button', { name: 'Remove row' })).not.toBeInTheDocument();
  const row = canvas.getByRole('row', { name: /Abe.*45/ });
  await expect(row).toHaveTextContent('Abe45');

  await userEvent.click(row);
  const removeBtn = canvas.getByRole('button', { name: 'Remove row' });
  await expect(removeBtn).toBeInTheDocument();

  await userEvent.click(removeBtn);
  await expect(canvas.getAllByRole('row')).toHaveLength(8);
  await expect(canvas.getAllByRole('row')[2]).toHaveTextContent('Monserrat44');
});
