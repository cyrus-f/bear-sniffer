import { useEffect, useState } from "react";
import { ChevronDoubleLeftIcon, ChevronDoubleDownIcon } from "@heroicons/react/16/solid"; 

function IssueItem({ smellInfo }) {

  const [smell, setSmell] = useState(smellInfo);
  const [isMoreInfoShowing, setMoreInfoShowing] = useState(false);

  const severityBorder = {
    critical: "border-l-4 border-l-[var(--vscode-editorError-foreground)]",
    major: "border-l-4 border-l-[var(--vscode-editorWarning-foreground)]",
    minor: "border-l-4 border-l-[var(--vscode-editorInfo-foreground)]",
  };

  useEffect(() => {
    setSmell(smellInfo);
  }, [smellInfo]);

  return (
    <div
      className={[
        "border-t-2 border-[var(--vscode-widget-border)]",
        "last:border-b-2",
        "hover:bg-[var(--vscode-sideBar-dropBackground)]",
      ].join(" ")}
      style={{ fontSize: "1.2em" }}
      onClick={() => setMoreInfoShowing(!isMoreInfoShowing)}
    >
      <div className={`pl-2 m-1 ${severityBorder[smell.severity] || ''}`}>
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row gap-2">
              <p className="">Line {smell.line}:</p>
              <p className="title">{smell.message}</p>
          </div>
          <div className="pr-1">
            {isSuggestionShowing ? (
                <ChevronDoubleDownIcon className="h-5 w-5 text-[var(--vscode-icon-foreground)]"/>
            ) : (
                <ChevronDoubleLeftIcon className="h-5 w-5 text-[var(--vscode-icon-foreground)]"/>
            )}
          </div>
        </div>

        {isMoreInfoShowing && smell.description && (
          <div className="pl-3 pt-3 text-[var(--vscode-descriptionForeground)]">
            <p className="leading-6">
              {smell.description}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default IssueItem;