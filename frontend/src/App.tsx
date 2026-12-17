import './App.css'
import { Header } from './components/header'
import { ModeSelector } from './components/mode-selector'
import { ProgressPanel } from './components/progress-panel'
import { UpdateModal } from './components/update-modal'
import { Version } from './components/version'
import { useInstaller } from './hooks/use-installer'

function App() {
	const state = useInstaller()

	return (
		<div className='app'>
			<Header statusLabel={state.statusLabel} statusDotClass={state.statusDotClass} />

			<div className='app-body'>
				<div className='app-content'>
					<div className='installer-page'>
						<div className='page-heading'>
							<h1>Setup Void Presence</h1>
							<p>
								Install the <strong>latest release</strong>, or remove an existing installation.
							</p>
						</div>

						<Version
							mode={state.mode}
							isInstallingUpdate={state.isInstallingUpdate}
							releaseVersion={state.releaseVersion}
							isFetching={state.isFetching}
							installState={state.installState}
							handleRefreshClick={state.handleRefreshClick}
							removePath={state.removePath}
						/>

						<ModeSelector
							mode={state.mode}
							installState={state.installState}
							isInstallingUpdate={state.isInstallingUpdate}
							setModeInstall={state.setModeInstall}
							setModeRemove={state.setModeRemove}
						/>

						<ProgressPanel
							mode={state.mode}
							isInstallingUpdate={state.isInstallingUpdate}
							progress={state.progress}
							progressLabel={state.progressLabel}
							removeStatus={state.removeStatus}
							installState={state.installState}
							nextButtonLabel={state.nextButtonLabel}
							handleNextClick={state.handleNextClick}
						/>
					</div>
				</div>
			</div>

			<UpdateModal
				isOpen={state.isUpdateModalOpen}
				overlayOpenAttr={state.overlayOpenAttr}
				updateInfo={state.updateInfo}
				isInstallingUpdate={state.isInstallingUpdate}
				installState={state.installState}
				setIsUpdateModalOpen={state.setIsUpdateModalOpen}
				runUpdateInstallFlow={state.runUpdateInstallFlow}
			/>
		</div>
	)
}

export default App
