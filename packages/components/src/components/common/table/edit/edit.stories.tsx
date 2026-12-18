import preview from '../../../../storybook/preview';
import { expect, screen, type within, waitFor } from 'storybook/test';
import { dataTableHelper } from '@/components/common/table/utils';
import { flexRender, useTable } from '@tanstack/react-table';
import { Fragment, useState } from 'react';
import { tableData, type Payment } from '../data';
import { MessageRow, SelectRow } from '../row/row';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table';
import { ComboCell, InputCell, SelectCell } from './edit';

const meta = preview.meta({
  title: 'Common/Table/Edit',
  component: Table
});

const { columnHelper, tableOptions } = dataTableHelper<Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor('status', {
    header: () => <span>Select</span>,
    cell: cell => (
      <SelectCell
        cell={cell}
        items={[
          { value: 'pending', label: 'Pending' },
          { value: 'processing', label: 'Processing' },
          { value: 'success', label: 'Success' },
          { value: 'failed', label: 'Failed' }
        ]}
        placeholder={'Select a state'}
        disabled={cell.row.original.id === 'INV006'}
      />
    )
  }),
  columnHelper.accessor('email', {
    header: () => <span>Input</span>,
    cell: cell => <InputCell cell={cell} placeholder='Enter an email address' disabled={cell.row.original.id === 'INV006'} />
  }),
  columnHelper.accessor('amount', {
    header: () => <span>Combobox</span>,
    cell: cell => (
      <ComboCell
        cell={cell}
        options={[{ value: '123' }, { value: '456' }, { value: '789' }]}
        placeholder='Enter amount'
        disabled={cell.row.original.id === 'INV006'}
      />
    )
  })
]);

function EditTableDemo() {
  const [data, setData] = useState(tableData);

  const table = useTable({
    ...tableOptions,
    data,
    columns,
    meta: {
      updateData: (rowId, columnId, value) => {
        setData(old =>
          old.map((row, index) => {
            const rowIndex = parseInt(rowId);
            if (index === rowIndex && data[rowIndex]) {
              return { ...data[rowIndex], [columnId]: value };
            }
            return row;
          })
        );
      }
    }
  });

  return (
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
        {table.getRowModel().rows.map((row, index) => (
          <Fragment key={row.id}>
            <SelectRow row={row}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </SelectRow>
            <MessageRow
              message={index === 2 ? { message: 'This is an error', variant: 'error' } : undefined}
              columnCount={columns.length}
            />
          </Fragment>
        ))}
      </TableBody>
    </Table>
  );
}

export const Default = meta.story({
  render: () => <EditTableDemo />
});

Default.test('select', async ({ canvas, userEvent }) => {
  const select = canvas.getAllByRole('combobox')[0];
  await expect(select).toHaveTextContent('Success');

  await userEvent.click(requireElement(select));
  await waitFor(async () => expect(select).toHaveAttribute('aria-expanded', 'true'));
  const listbox = await screen.findByRole('listbox');
  await waitFor(async () => expect(listbox).toBeVisible());

  await userEvent.keyboard('[ArrowDown]');
  await userEvent.keyboard('[Enter]');
  await waitFor(async () => expect(canvas.getAllByRole('row')[1]).toHaveAttribute('data-state', 'selected'));
  await waitFor(async () => expect(canvas.getAllByRole('combobox')[0]).toHaveTextContent('Failed'));
});

Default.test('input', async ({ canvas, userEvent }) => {
  const input = canvas.getAllByRole('textbox')[0];
  await expect(input).toHaveValue('ken99@yahoo.com');

  await userEvent.click(requireElement(input));
  await userEvent.keyboard('1');
  await userEvent.tab();
  await expect(canvas.getAllByRole('row')[1]).toHaveAttribute('data-state', 'selected');
  await expect(canvas.getAllByRole('textbox')[0]).toHaveValue('ken99@yahoo.com1');
});

Default.test('combobox', async ({ canvas, userEvent }) => {
  const combobox = canvas.getAllByRole('combobox')[1];
  await expect(combobox).toHaveValue('316');

  await userEvent.click(requireElement(combobox));
  await expect(await screen.findByRole('listbox')).toBeInTheDocument();

  await userEvent.keyboard('[ArrowDown]');
  await userEvent.keyboard('[Enter]');
  await expect(canvas.getAllByRole('row')[1]).toHaveAttribute('data-state', 'selected');
  await expect(canvas.getAllByRole('combobox')[1]).toHaveValue('123');
});

const setupTable = async (
  canvas: ReturnType<typeof within>,
  user: { click: (element: Element) => Promise<void>; keyboard: (keys: string) => Promise<void> }
) => {
  const rows = canvas.getAllByRole('row');
  await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
  await user.click(requireElement(rows[1]));
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(rows[2]).toHaveAttribute('data-state', 'unselected');
  return { rows, user };
};

const selectRowAndNavigate = async (rows: HTMLElement[], user: { keyboard: (keys: string) => Promise<void> }, colIndex: number) => {
  // Navigate to the correct column
  for (let i = 0; i <= colIndex; i++) {
    await user.keyboard('[Tab]');
  }
  const tagName = colIndex === 0 ? 'button' : 'input';
  await expect(rows[1]?.getElementsByTagName('td')[colIndex]?.getElementsByTagName(tagName)[0]).toHaveFocus();

  // Move down two rows
  await user.keyboard('[ArrowDown]');
  await user.keyboard('[ArrowDown]');

  await expect(rows[1]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[3]).toHaveAttribute('data-state', 'selected');
  await expect(rows[3]?.getElementsByTagName('td')[colIndex]?.getElementsByTagName(tagName)[0]).toHaveFocus();

  // Check jump over disabled select cell
  await user.keyboard('[ArrowDown]');
  await user.keyboard('[ArrowDown]');
  await user.keyboard('[ArrowDown]');

  await expect(rows[8]).toHaveAttribute('data-state', 'selected');
  await expect(rows[3]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[8]?.getElementsByTagName('td')[colIndex]?.getElementsByTagName(tagName)[0]).toHaveFocus();

  await user.keyboard('[ArrowUp]');
  await expect(rows[6]).toHaveAttribute('data-state', 'selected');
  await expect(rows[8]).toHaveAttribute('data-state', 'unselected');
  await expect(rows[6]?.getElementsByTagName('td')[colIndex]?.getElementsByTagName(tagName)[0]).toHaveFocus();
};

Default.test('keyboard navigation with arrow for select cell', async ({ canvas, userEvent }) => {
  const { rows, user } = await setupTable(canvas, userEvent);
  await selectRowAndNavigate(rows, user, 0);
});

Default.test('keyboard navigation with arrow for input cell', async ({ canvas, userEvent }) => {
  const { rows, user } = await setupTable(canvas, userEvent);
  await selectRowAndNavigate(rows, user, 1);
});

Default.test('keyboard navigation with arrow for combo cell', async ({ canvas, userEvent }) => {
  const { rows, user } = await setupTable(canvas, userEvent);
  await selectRowAndNavigate(rows, user, 2);
});

Default.test('open select menu with enter and nav with arrow', async ({ canvas, userEvent }) => {
  const { rows, user } = await setupTable(canvas, userEvent);
  const select = canvas.getAllByRole('combobox')[0];
  await expect(select).toHaveTextContent('Success');
  await user.keyboard('[Tab]');
  await expect(rows[1]?.getElementsByTagName('td')[0]?.getElementsByTagName('button')[0]).toHaveFocus();
  await user.keyboard('[Enter]');
  await expect(await screen.findByRole('listbox')).toBeInTheDocument();

  await userEvent.keyboard('[ArrowDown]');
  await userEvent.keyboard('[Enter]');
  await expect(rows[1]).toHaveAttribute('data-state', 'selected');
  await expect(canvas.getAllByRole('combobox')[0]).toHaveTextContent('Failed');
});

Default.test('open combobox menu with enter and nav with arrow', async ({ canvas, userEvent }) => {
  const { rows, user } = await setupTable(canvas, userEvent);
  const combobox = canvas.getAllByRole('combobox')[1];
  await expect(combobox).toHaveValue('316');
  await user.keyboard('[Tab]');
  await user.keyboard('[Tab]');
  await user.keyboard('[Tab]');
  await expect(rows[1]?.getElementsByTagName('td')[2]?.getElementsByTagName('input')[0]).toHaveFocus();
  await user.keyboard('[Enter]');
  await expect(await screen.findByRole('listbox')).toBeInTheDocument();

  await userEvent.keyboard('[ArrowDown]');
  await userEvent.keyboard('[Enter]');
  await expect(canvas.getAllByRole('row')[1]).toHaveAttribute('data-state', 'selected');
  await expect(canvas.getAllByRole('combobox')[1]).toHaveValue('456');
});

function requireElement(element: HTMLElement | undefined) {
  if (!element) throw new Error('Expected element to exist');
  return element;
}
