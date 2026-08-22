import { useState } from 'react'

function Reservation() {
	const [reservationSent, setReservationSent] = useState(false)

	function handleReservation(event) {
		event.preventDefault()
		setReservationSent(true)
	}

	return (
		<section className="reserve-section page-grid" id="reserve">
			<div className="reserve-heading">
				<p className="section-kicker">03 / Your table</p>
				<h2>
					Make a night
					<br />
					<em>of it.</em>
				</h2>
			</div>

			<form className="reservation-form" onSubmit={handleReservation}>
				<label>
					Name
					<input required type="text" placeholder="Your name" />
				</label>

				<label>
					Email
					<input required type="email" placeholder="you@example.com" />
				</label>

				<div className="form-row">
					<label>
						Date
						<input required type="date" />
					</label>

					<label>
						Guests
						<select defaultValue="2">
							<option>2 guests</option>
							<option>3 guests</option>
							<option>4 guests</option>
							<option>5+ guests</option>
						</select>
					</label>
				</div>

				<button className="button button-full" type="submit">
					{reservationSent ? 'Request received' : 'Request a reservation'}
				</button>

				{reservationSent && (
					<p className="form-message">
						Thank you. We will be in touch shortly to confirm your table.
					</p>
				)}
			</form>
		</section>
	)
}

export default Reservation