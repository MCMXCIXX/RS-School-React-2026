interface DashboaedItemProps {
  title: string;
  value: number | string;
  descr: string;
}

export function DashboaedItem(props: DashboaedItemProps) {
  const { title, value, descr } = props;
  return (
    <>
      <h2>{title}</h2>
      <h3>{value}</h3>
      <p>{descr}</p>
    </>
  );
}
