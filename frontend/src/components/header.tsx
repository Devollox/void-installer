import { Quit, WindowMinimise } from '../../wailsjs/runtime/runtime'

interface HeaderProps {
	statusLabel: string
	statusDotClass: string
}

export function Header({ statusLabel, statusDotClass }: HeaderProps) {
	return (
		<div className='titlebar'>
			<div className='titlebar-controls'>
				<button
					className='titlebar-btn'
					onClick={() => WindowMinimise()}
					type='button'
					aria-label='Minimize'
				>
					<svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round'>
						<path d='M5 12h14' />
					</svg>
				</button>
				<button
					className='titlebar-btn'
					onClick={() => Quit()}
					type='button'
					aria-label='Close'
				>
					<svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round'>
						<path d='m18 6-12 12M6 6l12 12' />
					</svg>
				</button>
			</div>
		</div>
	)
}
