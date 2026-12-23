type Props = {
  head: string[];
  widths: string[];
  rows: [string, ...string[]][];
};

export default function DocTable({ head, widths, rows }: Props) {
  return (
    <div className='table-scroll'>
      <table className='t'>
        <thead>
          <tr>
            {head.map((title, index) => (
              <th key={title} scope='col' style={{ width: widths[index] }}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <td>
                <code className='mono' translate='no'>{name}</code>
              </td>
              {cells.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
