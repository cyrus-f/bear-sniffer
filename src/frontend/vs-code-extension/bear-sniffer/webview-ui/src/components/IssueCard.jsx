import { useState } from "react";

function IssueCardUI({ smellInfo }) {
  const [smell, setSmell] = useState(smellInfo);

  const [isSuggestionShowing, setSuggestionShowing] = useState(false);

  return (
    <details
      className={`card ${smell.severity || ''}`}
      onClick={() => setSuggestionShowing(!isSuggestionShowing)}
    >
      <summary className="flex flex-row justify-between">
        <span className="title">Line {smell.line}: {smell.message}</span>
        <span className={`badge ${smell.severity || ''}`}>{smell.severity}</span>
      </summary>

      {isSuggestionShowing && smell.suggestion && (
		<p className="suggestion">{smell.suggestion}</p>
      )}

    </details>
  )
}

export default IssueCardUI;