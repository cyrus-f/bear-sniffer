import { useState } from "react";
import Severity from "../resources/Severity";
import ToggleButton from "./ToggleButton";

function IssueFilter({ severityCounts, severityFilterCallback }) {

  const [btnStates, setBtnStates] = useState({
    [Severity.critical]: true,
    [Severity.major]: true,
    [Severity.minor]: true,
  });

  const toggleBtn = (severity) => {
    const state = btnStates[severity];
    state ? severityFilterCallback(severity, false) : severityFilterCallback(severity, true);
    setBtnStates((prev) => ({
      ...prev,
      [severity]: !state,
    }));
  }

  return (
    <div className="flex flex-row gap-1 flex-wrap">
      {Object.entries(btnStates).map(([severity, state]) => (
        <ToggleButton
          severity={severity}
          active={state}
          count={severityCounts[severity]}
          onToggle={toggleBtn}
        />
      ))}
    </div>
  );
}

export default IssueFilter;