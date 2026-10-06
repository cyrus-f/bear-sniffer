import { ArrowPathIcon } from "@heroicons/react/16/solid";

function RefreshButton({ refreshCallback }) {
  return (
    <button
      onClick={refreshCallback}
      className="
        p-2
        rounded-full
        bg-[var(--vscode-button-background)]
        focus:outline-none focus-visible:ring-2
        hover:opacity-80
      "
    >
      <ArrowPathIcon 
        className="w-5 h-5 text-(--vscode-button-foreground)"
      />
    </button>
  );
}

export default RefreshButton;