export default function Skeleton(props) {
  return (
    <div
      className={`animate-pulse w-full h-4 rounded-md bg-gray-200 dark:bg-gray-800 ${props.className}`}
    />
  );
}
