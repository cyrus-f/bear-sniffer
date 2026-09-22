import { useState } from "react";

function IssueFilter({ severityFilterCallback, smellFilterCallback }) {

  const ON = true
  const OFF = false
  const OFF_VALUE = "opacity-70";

  const [criticalBtnState, setCriticalBtnState] = useState(ON);
  const [majorBtnState, setMajorBtnState] = useState(ON);
  const [minorBtnState, setMinorBtnState] = useState(ON);

  const toggleCriticalBtn = () => {
    if (criticalBtnState == OFF) severityFilterCallback("critical", ON);
    if (criticalBtnState == ON) severityFilterCallback("critical", OFF);
    setCriticalBtnState(criticalBtnState ? OFF : ON);

  };

  const toggleMajorBtn = () => {
    if (majorBtnState == OFF) severityFilterCallback("major", ON);
    if (majorBtnState == ON) severityFilterCallback("major", OFF);
    setMajorBtnState(majorBtnState ? OFF : ON);
  };

  const toggleMinorBtn = () => {
    if (minorBtnState == OFF) severityFilterCallback("minor", ON);
    if (minorBtnState == ON) severityFilterCallback("minor", OFF);
    setMinorBtnState(minorBtnState ? OFF : ON);
  };


  return (
    <div className="flex flex-row">
    <div className="
        grid grid-cols-3
        text-[var(--vscode-editor-foreground)]
    ">
      {/* Critical */}
      <button
        className={`
          bg-[var(--vscode-editorError-foreground)]
          text-white font-bold
          py-2 px-4 rounded-l
          ${criticalBtnState ? "" : OFF_VALUE}
        `}
        onClick={toggleCriticalBtn}
      >Critical</button>

      {/* Major */}
      <button
        className={`
          bg-[var(--vscode-editorWarning-foreground)]
          text-white font-bold
          py-2 px-4
          ${majorBtnState ? "" : OFF_VALUE}
        `}
        onClick={toggleMajorBtn}
      >Major</button>

      {/* Minor */}
      <button
        className={`
          bg-[var(--vscode-editorInfo-foreground)]
          text-white font-bold
          py-2 px-4 rounded-r
          ${minorBtnState ? "" : OFF_VALUE}
        `}
        onClick={toggleMinorBtn}
      >Minor</button>

    </div>
  </div>
  );
}

export default IssueFilter;