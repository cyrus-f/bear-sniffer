import { useEffect, useState } from 'react';
import { vscode } from './vscode.js';

import IssueItem from './components/IssueItem.jsx';
import IssueFilter from './components/IssueFilter.jsx';
import RefreshButton from './components/RefreshButton.jsx';
import Severity from "../../Severity.js";
import FileLabel from './components/FileLabel.jsx';
import notPythonImage from "./images/no-python-bear.png";

function App() {
	const [ready, setReady] = useState(false);
	const [allSmells, setAllSmells] = useState([]);
	const [smellCounts, setSmellCounts] = useState({
		[Severity.critical]: 0,
		[Severity.major]: 0,
		[Severity.minor]: 0,
	});

	const [severityFilter, setSeverityFilter] = useState({
		[Severity.critical]: true,
		[Severity.major]: true,
		[Severity.minor]: true,
	});

	const [fileLabel, setFileLabel] = useState('');

	useEffect(() => {
		const onMessage = (event) => {
			const message = event.data;
			if (!message || message.type !== 'updateSmells') {
				return;
			}

			setReady(true);

			const smells = Array.isArray(message.smells) ? message.smells : [] 
			setAllSmells(smells);

			const counts = {
				[Severity.critical]: 0,
				[Severity.major]: 0,
				[Severity.minor]: 0,

			};

			smells.forEach((smell) => {
				const severity = Severity.toSeverity(smell.severity);
				if (counts[severity] !== undefined)
					counts[severity]++;
			});
			setSmellCounts(counts);

			setFileLabel(typeof message.fileLabel === 'string' ? message.fileLabel : '');
		};

		window.addEventListener('message', onMessage);
		vscode.postMessage({ type: 'ready' });

		return () => window.removeEventListener('message', onMessage);
	}, []);

	const goToLine = (line) => {
		vscode.postMessage({ type: 'goToLine', line: Number(line) });
	};

	const refreshSmells = () => {
		vscode.postMessage({ type: "reloadSmells" });
	}


	const changeSeverityFilter = (filter, state) => {
		setSeverityFilter((prevFilter) => ({
			...prevFilter,
			[filter]: state,
		}));
	};

	const filteredSmells = allSmells.filter((smell) => severityFilter[Severity.toSeverity(smell.severity)]);

	const isPythonFileName = (fileLabel) => {
		return fileLabel.endsWith(".py");
	};

	const showCorrectOutput = (fileLabel, smells) => {
		const isPyFile = isPythonFileName(fileLabel);
		if (isPyFile === false) {
			return (
				<img src={notPythonImage} alt="Not a python file" width="800" />
			);
		}

		if (smells.length === 0) {
			return (
				<p className="empty">No Code Smells Found!</p>
			);
		} else {
			return (
				<div className="flex flex-col gap-1">
					{smells.map((smell, index) => <IssueItem index={index} smellInfo={smell} goToLineCallback={goToLine} /> )}
				</div>
			);
		}
	}

	return (
		<main className="flex flex-col gap-3">
				<div className="
					flex flex-row justify-between pb-2
				">
					<IssueFilter severityCounts={smellCounts} severityFilterCallback={changeSeverityFilter} />
					<RefreshButton refreshCallback={refreshSmells}/>
				</div>
				<FileLabel className="p-2" file={fileLabel} />
				{ ready ? showCorrectOutput(fileLabel, filteredSmells) : <p className="empty">Run Bear Sniff to analyse the active Python file.</p> }
		</main>
	);
}

export default App;