import CheckBox from "../checkbox";

export function Body() {
  return (
    <td className="border-b border-neutral ps-sm">
      <CheckBox />
    </td>
  );
}

export function Header() {
  return (
    <th className="ps-sm">
      <CheckBox />
    </th>
  );
}
