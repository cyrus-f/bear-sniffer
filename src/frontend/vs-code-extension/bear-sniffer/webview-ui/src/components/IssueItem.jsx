import { useEffect, useState } from "react";
import { ChevronDoubleLeftIcon, ChevronDoubleDownIcon } from "@heroicons/react/16/solid"; 
import Severity from "../resources/Severity";

/*
 Want the entire background of the active showing issue
 to be highlighted a different colour, probably make it a more focused section

 editor background??

 Find what vscode styling element that is.
*/

/**
 * @param {*} param0 
 * @returns 
 */
function IssueItem({ smellInfo, goToLineCallback }) {

  const [smell, setSmell] = useState(smellInfo);
  const [isMoreInfoShowing, setMoreInfoShowing] = useState(false);

  useEffect(() => {
    setSmell(smellInfo);
  }, [smellInfo]);

  const handleOnClick = () => {
    setMoreInfoShowing(!isMoreInfoShowing);

    if (!isMoreInfoShowing)
      goToLineCallback(smell.startPosition.row + 1);

  }

  return (
    <div
      className="
        m-1 rounded-xs
        border-1 border-l-3
      "
      style={{
        borderColor: "var(--vscode-sideBar-border)",
        borderLeftColor: Severity.getColour(smellInfo.severity),
        backgroundColor: isMoreInfoShowing ? "var(--vscode-editor-background)" : "var(--vscode-sideBar-background",
      }}
    >
      <div
        className="pl-2 flex flex-row justify-between items-center hover:bg-(--vscode-sideBar-dropBackground)"
        onClick={handleOnClick}
      >
        <div className="flex flex-row gap-2">
            <p className="">Line {smell.startPosition.row + 1}:</p>
            <p className="title">{smell.smellName}</p>
        </div>
        <div className="pr-1">
          {isMoreInfoShowing ? (
              <ChevronDoubleDownIcon className="h-5 w-5 text-(--vscode-icon-foreground)"/>
          ) : (
              <ChevronDoubleLeftIcon className="h-5 w-5 text-(--vscode-icon-foreground)"/>
          )}
        </div>
      </div>

      {isMoreInfoShowing && smell.description && (
        <div className="pl-4 p-3 text-(--vscode-editor-foreground)">
          <p className="leading-6">
            {smell.description}
          </p>
        </div>
      )}
    </div>
  )
}

export default IssueItem;