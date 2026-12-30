import { Mode } from '../hooks/use-installer'

interface ProgressPanelProps {
	mode: Mode
	isInstallingUpdate: boolean
	progress: number
	progressLabel: string
	removeStatus: string
	installState: string
	nextButtonLabel: string
	handleNextClick: () => void
}

export function ProgressPanel(props: ProgressPanelProps) {
	const {
		mode,
		isInstallingUpdate,
		progress,
		progressLabel,
		removeStatus,
		installState,
		nextButtonLabel,
		handleNextClick,
	} = props

	const isRunning = installState === 'running' || isInstallingUpdate
	const showProgress = (mode === 'install' && isRunning) || isInstallingUpdate
	const removeDone = mode === 'remove' && removeStatus !== 'Idle'
	const danger = mode === 'remove'

	return (
		<div className='installer-footer'>
			{showProgress && (
				<div className='progress'>
					<div className='progress-meta'>
						<span className='progress-label'>
							{isInstallingUpdate ? 'Update progress' : 'Install progress'}
						</span>
						<span className='progress-pct'>{progress}%</span>
					</div>
					<div className='progress-track'>
						<div className='progress-fill' style={{ width: `${progress}%` }} />
					</div>
					<div className='progress-sub'>{progressLabel}</div>
				</div>
			)}

			{!showProgress && removeDone && <div className='progress-sub'>{removeStatus}</div>}

			<div className='footer-bar'>
				<span className='footer-note'>
					{mode === 'remove' && !removeDone ? 'Removal targets the detected install location.' : ''}
				</span>
				<button
					className={danger ? 'btn btn--danger' : 'btn btn--primary'}
					type='button'
					onClick={handleNextClick}
					disabled={isRunning}
				>
					{nextButtonLabel}
				</button>
			</div>
		</div>
	)
}
