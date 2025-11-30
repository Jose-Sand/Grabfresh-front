import { Collapse, Container } from 'react-bootstrap'
import AppMenu from './Menu'

type NavbarProps = {
	isMenuOpened?: boolean
}
const NavBar = ({ isMenuOpened }: NavbarProps) => {
	return (
		<div className="topnav">
			<Container fluid>
				<nav className="navbar navbar-expand-lg">
					<Collapse in={isMenuOpened}>
						<div className="collapse navbar-collapse" id="topnav-menu-content">
							<AppMenu menuItems={[]} />
						</div>
					</Collapse>
				</nav>
			</Container>
		</div>
	)
}

export default NavBar
