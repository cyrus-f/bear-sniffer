import { useEffect, useState } from 'react';
import { vscode } from './vscode.js';

import IssueItem from './components/IssueItem.jsx';
import IssueFilter from './components/IssueFilter.jsx';

function App() {
	const [allSmells, setAllSmells] = useState([]);

	const [severityFilter, setSeverityFilter] = useState({
		"critial": true,
		"major": true,
		"minor": true,
	});

	const [fileLabel, setFileLabel] = useState('');

	useEffect(() => {
		const onMessage = (event) => {
			const message = event.data;
			if (!message || message.type !== 'updateSmells') {
				return;
			}

			setAllSmells(Array.isArray(message.smells) ? message.smells : []);
			setFileLabel(typeof message.fileLabel === 'string' ? message.fileLabel : '');
		};

		window.addEventListener('message', onMessage);
		vscode.postMessage({ type: 'ready' });

		return () => window.removeEventListener('message', onMessage);
	}, []);

	const goToLine = (line) => {
		vscode.postMessage({ type: 'goToLine', line: Number(line) });
	};


	const changeSeverityFilter = (filter, state) => {
		setSeverityFilter((prevFilter) => ({
			...prevFilter,
			[filter]: state,
		}));
	};

	const filteredSmells = allSmells.filter((smell) => severityFilter[smell.severity]);

	return (
		<main>
			{allSmells.length === 0 ? (
				<p className="empty">
					{fileLabel ? `No code smells found in ${fileLabel}.` : 'Run Bear Sniff to analyse the active Python file.'}
				</p>
			) : (
				<div className="flex flex-col gap-1">
					<IssueFilter severityFilterCallback={changeSeverityFilter} />
					{filteredSmells.length === 0 ? (
						<p className="empty">No code smells found.</p>
					) : (
						filteredSmells.map((smell, index) => <IssueItem index={index} smellInfo={smell} />)
					)
				}
				</div>
			)}
		</main>
	);
}

export default App;
