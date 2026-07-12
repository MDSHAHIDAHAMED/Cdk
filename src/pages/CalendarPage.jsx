import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calendarDays } from '../data/viewPagesData';
import { slugifyTitle } from '../data/productData';
import './ViewPages.css';

const YEARS = [2030, 2029, 2028, 2027, 2026, 2025, 2024, 2023];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKS = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'];
const PLATFORMS = ['All', 'PC', 'PS5', 'Xbox', 'Switch'];

const CalendarPage = () => {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState('July');
  const [week, setWeek] = useState('Week 1');
  const [platform, setPlatform] = useState('All');

  const days = useMemo(() => {
    return calendarDays.map((day) => ({
      ...day,
      games: day.games.filter((g) => platform === 'All' || g.platforms.includes(platform)),
    })).filter((day) => day.games.length > 0);
  }, [platform]);

  return (
    <div className="view-page calendar-view">
      <h1>Game Release Calendar</h1>

      <div className="calendar-controls">
        <div className="calendar-selects">
          <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <select value={week} onChange={(e) => setWeek(e.target.value)}>
            {WEEKS.map((w) => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        <div className="calendar-platforms">
          <span>Select platform:</span>
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              className={platform === p ? 'is-active' : ''}
              onClick={() => setPlatform(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {days.map((day) => (
        <section key={day.date} className="calendar-day">
          <div className="calendar-day-head">
            <h2>{day.date}</h2>
            <span>{day.games.length} games</span>
          </div>
          <div className="calendar-game-grid">
            {day.games.map((game) => (
              <Link key={game.id} to={`/product/${slugifyTitle(game.title)}`} className="calendar-game-card">
                <span className="calendar-game-title">{game.title}</span>
                <img src={game.image} alt={game.title} />
                <div className="calendar-platform-tags">
                  {game.platforms.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default CalendarPage;
