import { useI18n, BarList } from "@hustradio/unitary-ui";

const pagesData = [
  { name: "/home", value: 123456 },
  { name: "/discover", value: 98765 },
  { name: "/checkout", value: 76543 },
  { name: "/search", value: 54321 },
  { name: "/account", value: 23456 },
];

export function BarListDefault37A8EEC1Example() {
  const { locale } = useI18n();
  return (
    <BarList
      data={pagesData}
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
