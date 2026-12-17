import { useEffect } from 'react'
import { UpdateInfo } from '../hooks/use-installer'

interface UpdateModalProps {
	isOpen: boolean
	overlayOpenAttr: string
	updateInfo: UpdateInfo | null
	isInstallingUpdate: boolean
	installState: string
	setIsUpdateModalOpen: (v: boolean) => void
	runUpdateInstallFlow: () => void
}

export function UpdateModal(props: UpdateModalProps) {
	const {
		isOpen,
		overlayOpenAttr,
		updateInfo,
		isInstallingUpdate,
		installState,
		setIsUpdateModalOpen,
		runUpdateInstallFlow,
	} = props

	useEffect(() => {
		if (!isOpen) return
		const handler = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				e.preventDefault()
				setIsUpdateModalOpen(false)
			}
		}
		window.addEventListener('keydown', handler)
		return () => window.removeEventListener('keydown', handler)
	}, [isOpen, setIsUpdateModalOpen])

	return (
		<div className='dialog' data-open={overlayOpenAttr}>
			<div className='dialog-backdrop' onClick={() => setIsUpdateModalOpen(false)} />

			<div className='dialog-panel' role='dialog' aria-modal='true'>
				<div className='dialog-header'>
					<h2 className='dialog-title'>Installer update available</h2>
					<button
						className='dialog-close'
						type='button'
						onClick={() => setIsUpdateModalOpen(false)}
						aria-label='Close'
					>
						<svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round'>
							<path d='m18 6-12 12M6 6l12 12' />
						</svg>
					</button>
				</div>

				<div className='dialog-body'>
					<div>
						<div className='dialog-section-title'>Version</div>
						<div className='dialog-card'>
							<div className='dialog-row'>
								<span className='dialog-row-label'>Current</span>
								<span className='value-tag'>{updateInfo?.currentVersion || '—'}</span>
							</div>
							<div className='dialog-row'>
								<span className='dialog-row-label'>Latest</span>
								<span className='value-tag'>{updateInfo?.latestVersion || '—'}</span>
							</div>
						</div>
					</div>

					<div>
						<div className='dialog-section-title'>Package</div>
						<div className='dialog-card'>
							<div className='dialog-row'>
								<span className='dialog-row-label'>File</span>
								<span className='value-tag'>{updateInfo?.assetName || '—'}</span>
							</div>
						</div>
					</div>
				</div>

				<div className='dialog-actions'>
					<button
						type='button'
						className='btn btn--primary'
						onClick={runUpdateInstallFlow}
						disabled={
							isInstallingUpdate || !updateInfo?.assetUrl || installState === 'running'
						}
					>
						{isInstallingUpdate ? 'Updating…' : 'Download update'}
					</button>
				</div>
			</div>
		</div>
	)
}
