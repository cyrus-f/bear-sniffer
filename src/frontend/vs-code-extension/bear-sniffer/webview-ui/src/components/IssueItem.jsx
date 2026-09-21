import { useEffect, useState } from "react";
import { ChevronDoubleLeftIcon, ChevronDoubleDownIcon } from "@heroicons/react/16/solid"; 

/**
 * DEV NOTE: Change smell information to match proper JSON
 *
 * 
 * @param {*} param0 
 * @returns 
 */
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
      ].join(" ")}
      style={{ fontSize: "1.2em" }}
    >
      <div className={`pl-2 m-1 ${severityBorder[smell.severity] || ''}`}>
        <div
          className="flex flex-row justify-between items-center hover:bg-[var(--vscode-sideBar-dropBackground)]"
          onClick={() => setMoreInfoShowing(!isMoreInfoShowing)}
        >
          <div className="flex flex-row gap-2">
              <p className="">Line {smell.startPosition.row}:</p>
              <p className="title">{smell.smellName}</p>
          </div>
          <div className="pr-1">
            {isMoreInfoShowing ? (
                <ChevronDoubleDownIcon className="h-5 w-5 text-[var(--vscode-icon-foreground)]"/>
            ) : (
                <ChevronDoubleLeftIcon className="h-5 w-5 text-[var(--vscode-icon-foreground)]"/>
            )}
          </div>
        </div>

        {isMoreInfoShowing && smell.description && (
          <div className="p-3 text-[var(--vscode-editor-foreground)]">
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