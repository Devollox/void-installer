import { InstallState, Mode } from '../hooks/use-installer'

interface ModeSelectorProps {
	mode: Mode
	installState: InstallState
	isInstallingUpdate: boolean
	setModeInstall: () => void
	setModeRemove: () => void
}

export function ModeSelector(props: ModeSelectorProps) {
	const { mode, installState, isInstallingUpdate, setModeInstall, setModeRemove } = props
	const disabled = installState === 'running' || isInstallingUpdate

	return (
		<div className='section'>
			<div className='section-label'>Mode</div>

			<div className='mode-grid' role='radiogroup'>
				<button
					type='button'
					role='radio'
					aria-checked={mode === 'install'}
					onClick={setModeInstall}
					disabled={disabled}
					className='mode-card'
				>
					<div className='mode-card-top'>
						<span className='mode-card-title'>Install</span>
						<span className='mode-card-radio' />
					</div>
					<span className='mode-card-desc'>
						Download and integrate Void Presence into your Discord client.
					</span>
				</button>

				<button
					type='button'
					role='radio'
					aria-checked={mode === 'remove'}
					data-variant='danger'
					onClick={setModeRemove}
					disabled={disabled}
					className='mode-card'
				>
					<div className='mode-card-top'>
						<span className='mode-card-title'>Remove</span>
						<span className='mode-card-radio' />
					</div>
					<span className='mode-card-desc'>
						Selectively uninstall Void Presence.
					</span>
				</button>
			</div>
		</div>
	)
}
