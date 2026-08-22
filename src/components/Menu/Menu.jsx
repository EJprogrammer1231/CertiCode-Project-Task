import { useState } from 'react'
import { menuCategories, menuItems } from '../../data/menuItems'

function Menu() {
	const [activeCategory, setActiveCategory] = useState('All')

	const visibleItems =
		activeCategory === 'All'
			? menuItems
			: menuItems.filter((item) => item.category === activeCategory)

	return (
		<section className="menu-section page-grid" id="menu">
			<div className="section-intro">
				<p className="section-kicker">02 / Tonight at Field / Table</p>
				<h2>
					A short menu,
					<br />
					<em>well considered.</em>
				</h2>
				<p>Our dishes change with the market. These are a few constants.</p>
			</div>

			<div className="menu-panel">
				<div className="filter-row" role="group" aria-label="Filter menu by category">
					{menuCategories.map((category) => (
						<button
							className={activeCategory === category ? 'filter active' : 'filter'}
							key={category}
							onClick={() => setActiveCategory(category)}
						>
							{category}
						</button>
					))}
				</div>

				<div className="menu-list">
					{visibleItems.map((item) => (
						<article className="menu-item" key={item.name}>
							<div>
								<h3>{item.name}</h3>
								<p>{item.description}</p>
							</div>
							<strong>{item.price}</strong>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}

export default Menu