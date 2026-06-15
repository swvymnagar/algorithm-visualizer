interface ArrayBarProps {
  value: number;
  active?: boolean;
}

function ArrayBar({
  value,
  active = false,
}: ArrayBarProps) {
  return (
    <div
      className={`flex-1 ${
        active ? "bg-red-500" : "bg-blue-500"
      }`}
      style={{
        height: `${value * 3}px`,
      }}
    />
  );
}

export default ArrayBar;