export default function Alert({title, icon, children}) {
  return (
    <div className="p-2 rounded-md border border-gray-200 dark:border-gray-800 flex space-x-2">
        <div className="flex-shrink-0">{icon}</div>
        <div className="space-y-1">
            <h5>{title}</h5>
            <h5 className="text-sm text-gray-500 dark:text-gray-400">{children}</h5>
        </div>
    </div>
  );
}
