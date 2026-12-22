import type { ReactNode } from 'react';

export type Column<Row> = {
  key: string;
  header: string;
  render: (row: Row) => ReactNode;
  rowHeader?: boolean;
  numeric?: boolean;
  title?: boolean;
  width?: string;
};

type Props<Row> = {
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  minWidth?: number;
};

export default function Table<Row>({ columns, rows, rowKey, minWidth }: Props<Row>) {
  return (
    <div className='table-scroll'>
      <table className='t' style={{ minWidth }}>
        <thead>
          <tr>
            {columns.map(column => (
              <th
                key={column.key}
                scope='col'
                className={column.numeric ? 'num' : undefined}
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={rowKey(row)}>
              {columns.map(column => {
                const Cell = column.rowHeader ? 'th' : 'td';
                return (
                  <Cell
                    key={column.key}
                    scope={column.rowHeader ? 'row' : undefined}
                    className={column.numeric ? 'num' : column.title ? 'title' : undefined}
                  >
                    {column.render(row)}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
