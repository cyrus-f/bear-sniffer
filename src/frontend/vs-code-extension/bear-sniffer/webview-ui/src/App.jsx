import { useEffect, useState } from 'react';
import { vscode } from './vscode.js';

function App() {
	const [smells, setSmells] = useState([]);
	const [fileLabel, setFileLabel] = useState('');

	useEffect(() => {
		const onMessage = (event) => {
			const message = event.data;
			if (!message || message.type !== 'updateSmells') {
				return;
			}

			setSmells(Array.isArray(message.smells) ? message.smells : []);
			setFileLabel(typeof message.fileLabel === 'string' ? message.fileLabel : '');
		};

		window.addEventListener('message', onMessage);
		vscode.postMessage({ type: 'ready' });

		return () => window.removeEventListener('message', onMessage);
	}, []);

	const goToLine = (line) => {
		vscode.postMessage({ type: 'goToLine', line: Number(line) });
	};

	return (
		<main>
			<h1>Bear Sniffer</h1>
			<p className="meta">
				{smells.length} smell{smells.length === 1 ? '' : 's'}
				{fileLabel ? ` in ${fileLabel}` : ''}
			</p>
			{smells.length === 0 ? (
				<p className="empty">
					{fileLabel ? `No code smells found in ${fileLabel}.` : 'Run Bear Sniff to analyse the active Python file.'}
				</p>
			) : (
				smells.map((smell, index) => (
					<details
						key={`${smell.line}-${smell.message}-${index}`}
						className={`card ${smell.severity || ''}`}
						onClick={() => goToLine(smell.line)}
					>
						<summary>
							<span className="badge">{smell.severity}</span>
							<span className="title">{smell.message}</span>
							<button
								type="button"
								className="goto"
								onClick={(event) => {
									event.preventDefault();
									event.stopPropagation();
									goToLine(smell.line);
								}}
							>
								Line {smell.line}
							</button>
						</summary>
						<p className="suggestion">{smell.suggestion}</p>
					</details>
				))
			)}
		</main>
	);
}

export default App;
