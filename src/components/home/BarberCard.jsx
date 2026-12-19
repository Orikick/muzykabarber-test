import './BarberCard.css';

export default function BarberCard({ barber }) {
  return (
    <article className="barber-card">
      <div className="barber-card__photo">
        <img
          src={barber.photo}
          alt={`${barber.rank} ${barber.name} — Muzyka Barbershop`}
          loading="lazy"
          draggable="false"
          width="610"
          height="928"
        />
      </div>

      <div className="barber-card__info">
        <span className="barber-card__rank">{barber.rank}</span>
        <h3 className="barber-card__name">{barber.name}</h3>
      </div>
    </article>
  );
}
