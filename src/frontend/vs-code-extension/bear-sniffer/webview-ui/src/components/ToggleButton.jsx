import Severity from "../resources/Severity";

function ToggleButton({ severity, count, active, onToggle }) {
  const color = Severity.getColour(severity);

  return (
    <button
      onClick={() => onToggle(severity)}
      className={`
        flex items-center gap-2
        px-3 py-1.5
        rounded-full
        transition-opacity duration-150
        focus:outline-none focus-visible:ring-2
        hover:-translate-y-0.5
        ${active ? "" : "opacity-50"}
      `}
      style={{
        backgroundColor: "var(--vscode-input-background)",
        boxShadow: `inset 0 0 0 2px ${color}`,
        color: "var(--vscode-editor-foreground)",
      }}
    >
      <span
        className="text-[13px] font-medium capitalize"
      >
        {severity}
      </span>
      <span
        className="text-[13px]"
        style={{ color: "var(--vscode-editor-foreground)" }}
      >
        {count}
      </span>
    </button>
  );
}

export default ToggleButton;