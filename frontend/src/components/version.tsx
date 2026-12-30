import { Mode } from '../hooks/use-installer'

interface VersionProps {
	mode: Mode
	isInstallingUpdate: boolean
	releaseVersion: string
	isFetching: boolean
	installState: string
	handleRefreshClick: () => void
	removePath: string
}

export function Version(props: VersionProps) {
	const {
		mode,
		isInstallingUpdate,
		releaseVersion,
		isFetching,
		installState,
		handleRefreshClick,
		removePath,
	} = props

	const busy = isFetching || installState === 'running' || isInstallingUpdate
	const versionText = releaseVersion === 'Detecting…' ? 'Detecting…' : releaseVersion

	return (
		<div className='section'>
			<div className='section-label'>Release</div>

			<div className='card'>
				<div className='card-row'>
					<div className='card-row-info'>
						<span className='card-row-label'>Latest version</span>
						<span className='card-row-hint'>
							{isFetching ? 'Checking GitHub releases…' : 'Detected from GitHub releases'}
						</span>
					</div>

					<div className='card-row-end'>
						<span className='value-tag'>{versionText}</span>
						<button
							className='icon-btn'
							type='button'
							onClick={handleRefreshClick}
							disabled={busy}
							aria-label='Refresh'
						>
							<svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round'>
								<path d='M21 12a9 9 0 1 1-2.64-6.36' />
								<path d='M21 3v6h-6' />
							</svg>
						</button>
					</div>
				</div>

				<div className='card-row'>
					<div className='card-row-info'>
						<span className='card-row-label'>
							{mode === 'remove' ? 'Uninstall location' : 'Install location'}
						</span>
						<span className='card-row-hint'>
							{mode === 'remove'
								? 'Void Presence will be removed from this path'
								: 'The installer will place Void Presence here'}
						</span>
					</div>

					<div className='card-row-end'>
						<span className='path-text'>{removePath}</span>
					</div>
				</div>
			</div>
		</div>
	)
}
