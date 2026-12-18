import type { ReactNode } from 'react';
import { actions } from '@/lib/practice';

export function BriefTable({ renderLine }: { renderLine?: (line: number) => ReactNode }) {
  return (
    <div className="brief-table">
      <table>
        <caption>Three actions in the finished brief</caption>
        <thead>
          <tr>
            <th scope="col">Action</th>
            <th scope="col">Owner</th>
            <th scope="col">Due</th>
            <th scope="col">Line</th>
          </tr>
        </thead>
        <tbody>
          {actions.map((item) => (
            <tr key={item.source}>
              <th scope="row">{item.task}</th>
              <td>{item.owner}</td>
              <td>{item.due}</td>
              <td>{renderLine ? renderLine(item.source) : '[' + item.source + ']'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
