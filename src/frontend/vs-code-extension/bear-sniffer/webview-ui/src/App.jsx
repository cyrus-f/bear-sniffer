import { useEffect, useState } from 'react';
import { vscode } from './vscode.js';

import IssueItem from './components/IssueItem.jsx';
import IssueFilter from './components/IssueFilter.jsx';
import RefreshButton from './components/RefreshButton.jsx';
import Severity from "./resources/Severity.js";
import FileLabel from './components/FileLabel.jsx';

function App() {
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

			const smells = Array.isArray(message.smells) ? message.smells : [] 
			setAllSmells(smells);

			const counts = {
				[Severity.critical]: 0,
				[Severity.major]: 0,
				[Severity.minor]: 0,

			};

			smells.forEach((smell) => {
				if (counts[Severity.toSeverity(smell.severity)] !== undefined)
					counts[smell.severity]++;
			});
			setSmellCounts(counts);

			console.log(typeof message.fileLabel === 'string' ? message.fileLabel : '');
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

	return (
		<main className="flex flex-col gap-2">
				<div className="
					flex flex-row justify-between
				">
					<IssueFilter severityCounts={smellCounts} severityFilterCallback={changeSeverityFilter} />
					<RefreshButton refreshCallback={refreshSmells}/>
				</div>
				<FileLabel file={fileLabel} />
				{filteredSmells.length === 0 ? (
					<p className="empty">
						{fileLabel ? `No code smells found in ${fileLabel}.` : 'Run Bear Sniff to analyse the active Python file.'}
					</p>
				) : (
					<div className="flex flex-col gap-1">
						{filteredSmells.map((smell, index) => <IssueItem index={index} smellInfo={smell} goToLineCallback={goToLine} />)}
					</div>
				)
			}
		</main>
	);
}

export default App;
