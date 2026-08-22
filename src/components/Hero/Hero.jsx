import restaurantImage from '../../assets/restaurant.png'

function Hero() {
	return (
		<section className="hero-section page-grid">
			<div className="hero-copy reveal-up">
				<p className="eyebrow">Seasonal restaurant / Philippines, ANGONO RIZAL</p>
				<h1>
					Good food.
					<br />
					<em>Clear purpose.</em>
				</h1>
				<p className="hero-description">
					A neighborhood dining room where honest ingredients, open-fire
					cooking, and good company meet at the table.
				</p>
				<div className="hero-actions">
					<a className="button" href="#reserve">
						Book your table
					</a>
					<a className="text-link" href="#menu">
						Explore the menu
					</a>
				</div>
			</div>
      
			<div className="image-placeholder hero-placeholder reveal-up">
				<img className="hero-image" src={restaurantImage} alt="Savvy Spin Laundry Hub logo" />
			</div>
		</section>
	)
}

export default Hero