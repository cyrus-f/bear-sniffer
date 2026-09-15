
function IssueFilter({ }) {

  return (
    <div className="flex flex-row">
      <button className="
        bg-[var(--vscode-icon-foreground)]
        hover:opacity-80
        text-white font-bold 
        py-2 px-4 rounded-l"
    >Fi</button>
    <div className="
        grid grid-cols-3
        text-[var(--vscode-editor-foreground)]
    ">
      {/* Toggle Severity Buttons */}
      <button className="
        bg-[var(--vscode-editorError-foreground)]
        hover:opacity-80
        text-white font-bold 
        py-2 px-4"
      >Critical</button>
      <button className="
        bg-[var(--vscode-editorWarning-foreground)]
        hover:opacity-80
        text-white font-bold 
        py-2 px-4"
      >Major</button>
      <button className="
        bg-[var(--vscode-editorInfo-foreground)]
        hover:opacity-80
        text-white font-bold 
        py-2 px-4 rounded-r"
      >Minor</button>
    </div>
  </div>
  );
}

export default IssueFilter;