function Header() {
	return (
		<header className="site-header">
			<a className="wordmark" href="#top">
				Shavvy Restaurant
			</a>

			<nav className="main-nav" aria-label="Main navigation">
				<a href="#story">Our story</a>
				<a href="#menu">Menu</a>
				<a href="#visit">Visit</a>
			</nav>

			<a className="button button-small" href="#reserve">
				Reserve a table
			</a>
		</header>
	)
}

export default Header