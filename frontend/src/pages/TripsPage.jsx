import { useState } from 'react';
import { INITIAL_TRIPS } from '../data/trips';
import { useToast } from '../context/ToastContext';
import './TripsPage.css';

function TripsPage() {
  const toast = useToast();

  // State holding all trips
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  // State tracking the currently viewed trip ID
  const [activeTripId, setActiveTripId] = useState(INITIAL_TRIPS[0].id);

  // New activity form inputs state
  const [newActivityTime, setNewActivityTime] = useState('12:00 PM');
  const [newActivityTitle, setNewActivityTitle] = useState('');
  const [newActivityTag, setNewActivityTag] = useState('Expedition');
  const [selectedDayNumber, setSelectedDayNumber] = useState(1);

  // Plan New Expedition Modal State
  const [isNewTripModalOpen, setIsNewTripModalOpen] = useState(false);
  const [newTripTitle, setNewTripTitle] = useState('');
  const [newTripDest, setNewTripDest] = useState('');
  const [newTripDates, setNewTripDates] = useState('');
  const [newTripDaysCount, setNewTripDaysCount] = useState(3);
  const [newTripCover, setNewTripCover] = useState('https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80');

  // Find currently active trip
  const activeTrip = trips.find((t) => t.id === activeTripId) || trips[0];

  // 💡 IMMUTABLE TOGGLE: Toggles activity done: true/false
  const handleToggleActivity = (tripId, dayNum, activityId) => {
    let nowDone = false;
    setTrips((prevTrips) =>
      prevTrips.map((trip) => {
        if (trip.id !== tripId) return trip;
        return {
          ...trip,
          days: trip.days.map((day) => {
            if (day.dayNumber !== dayNum) return day;
            return {
              ...day,
              activities: day.activities.map((act) => {
                if (act.id !== activityId) return act;
                nowDone = !act.done;
                return { ...act, done: nowDone };
              }),
            };
          }),
        };
      })
    );

    if (nowDone) {
      toast.success('✓ Milestone marked complete!');
    } else {
      toast.info('Milestone reopened.');
    }
  };

  // 💡 IMMUTABLE ADD: Adds a new activity to a specific day
  const handleAddActivity = (e) => {
    e.preventDefault();
    if (!newActivityTitle.trim()) return;

    const newActivity = {
      id: `act-${Date.now()}`,
      time: newActivityTime,
      title: newActivityTitle.trim(),
      tag: newActivityTag,
      done: false,
    };

    setTrips((prevTrips) =>
      prevTrips.map((trip) => {
        if (trip.id !== activeTripId) return trip;
        return {
          ...trip,
          days: trip.days.map((day) => {
            if (day.dayNumber !== Number(selectedDayNumber)) return day;
            return {
              ...day,
              activities: [...day.activities, newActivity],
            };
          }),
        };
      })
    );

    toast.success(`Milestone added to Day ${selectedDayNumber}!`);
    setNewActivityTitle(''); // Reset input field
  };

  // 💡 IMMUTABLE DELETE: Removes an activity from a day
  const handleDeleteActivity = (dayNum, activityId) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) => {
        if (trip.id !== activeTripId) return trip;
        return {
          ...trip,
          days: trip.days.map((day) => {
            if (day.dayNumber !== dayNum) return day;
            return {
              ...day,
              activities: day.activities.filter((act) => act.id !== activityId),
            };
          }),
        };
      })
    );
    toast.info('Milestone removed from itinerary.');
  };

  // 💡 PLAN NEW EXPEDITION SUBMIT
  const handleCreateTrip = (e) => {
    e.preventDefault();
    if (!newTripTitle.trim() || !newTripDest.trim()) return;

    const daysArray = [];
    for (let i = 1; i <= Number(newTripDaysCount); i++) {
      daysArray.push({
        dayNumber: i,
        title: i === 1 ? 'Arrival & Private Enclave Check-in' : i === Number(newTripDaysCount) ? 'Departure & Executive Transfer' : `Day ${i} Curated Excursions`,
        activities: [
          {
            id: `act-seed-${Date.now()}-${i}`,
            time: '10:00 AM',
            title: i === 1 ? 'Private transfer & check-in' : 'Morning bespoke excursion',
            tag: i === 1 ? 'Logistics' : 'Expedition',
            done: false,
          }
        ],
      });
    }

    const newTrip = {
      id: `trip-${Date.now()}`,
      title: newTripTitle.trim(),
      destination: newTripDest.trim(),
      dates: newTripDates.trim() || 'TBD, 2026',
      status: 'Planning',
      coverImage: newTripCover,
      days: daysArray,
    };

    setTrips((prev) => [...prev, newTrip]);
    setActiveTripId(newTrip.id);
    setIsNewTripModalOpen(false);
    toast.success(`🎉 New expedition "${newTrip.title}" planned!`, 4000);

    // Reset form
    setNewTripTitle('');
    setNewTripDest('');
    setNewTripDates('');
    setNewTripDaysCount(3);
  };

  // Stats: Calculate total activities & completed %
  const totalActivities = activeTrip.days.reduce((acc, d) => acc + d.activities.length, 0);
  const completedActivities = activeTrip.days.reduce(
    (acc, d) => acc + d.activities.filter((a) => a.done).length,
    0
  );
  const progressPercent = totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : 0;

  return (
    <div className="trips-page">
      <div className="trips-container">
        
        {/* PAGE HEADER */}
        <div className="trips-header">
          <div>
            <span className="trips-eyebrow">EXPEDITION ARCHITECTURE</span>
            <h1 className="trips-title">Itinerary Planner</h1>
            <p className="trips-subtitle">
              Manage day-by-day schedules, private transfers, and curated cultural encounters.
            </p>
          </div>

          {/* TRIP SELECTOR TABS & NEW EXPEDITION BUTTON */}
          <div className="trip-tabs-container">
            <div className="trip-tabs">
              {trips.map((trip) => (
                <button
                  key={trip.id}
                  className={`trip-tab-btn ${trip.id === activeTripId ? 'active' : ''}`}
                  onClick={() => setActiveTripId(trip.id)}
                >
                  <span>{trip.destination}</span>
                  <span className="trip-tab-status">{trip.status}</span>
                </button>
              ))}
            </div>

            <button 
              className="plan-new-trip-btn"
              onClick={() => setIsNewTripModalOpen(true)}
              title="Plan New Expedition"
            >
              + Plan Expedition
            </button>
          </div>
        </div>

        {/* ACTIVE TRIP HERO CARD */}
        <div 
          className="active-trip-hero"
          style={{ backgroundImage: `linear-gradient(180deg, rgba(7, 13, 24, 0.4) 0%, rgba(7, 13, 24, 0.85) 100%), url(${activeTrip.coverImage})` }}
        >
          <div className="active-trip-info">
            <span className="active-trip-dates">📅 {activeTrip.dates}</span>
            <h2 className="active-trip-name">{activeTrip.title}</h2>
            <p className="active-trip-dest">📍 {activeTrip.destination}</p>
          </div>

          <div className="trip-progress-box">
            <div className="progress-top">
              <span>Expedition Completion</span>
              <strong>{progressPercent}%</strong>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <span className="progress-sub">
              {completedActivities} of {totalActivities} milestones fulfilled
            </span>
          </div>
        </div>

        {/* 2-COLUMN TIMELINE & SCHEDULE ENGINE */}
        <div className="trips-grid">
          
          {/* LEFT: DAY-BY-DAY TIMELINE */}
          <div className="timeline-col">
            {activeTrip.days.map((day) => (
              <div key={day.dayNumber} className="day-card">
                <div className="day-header">
                  <span className="day-badge">DAY {day.dayNumber}</span>
                  <h3 className="day-title">{day.title}</h3>
                </div>

                <div className="activities-list">
                  {day.activities.map((act) => (
                    <div key={act.id} className={`activity-row ${act.done ? 'completed' : ''}`}>
                      <input 
                        type="checkbox"
                        checked={act.done}
                        onChange={() => handleToggleActivity(activeTrip.id, day.dayNumber, act.id)}
                        className="activity-checkbox"
                      />
                      <div className="activity-time">{act.time}</div>
                      <div className="activity-info">
                        <span className="activity-title">{act.title}</span>
                        <span className={`activity-tag tag-${act.tag.toLowerCase()}`}>{act.tag}</span>
                      </div>
                      <button 
                        className="activity-delete-btn"
                        onClick={() => handleDeleteActivity(day.dayNumber, act.id)}
                        title="Remove Milestone"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: ADD MILESTONE CONSOLE */}
          <div className="sidebar-col">
            <div className="add-milestone-card">
              <h3 className="sidebar-title">✦ Schedule Milestone</h3>
              <p className="sidebar-subtitle">Add custom dining, private transport, or wellness sessions.</p>

              <form onSubmit={handleAddActivity}>
                <div className="form-group">
                  <label>Assign to Day</label>
                  <select 
                    value={selectedDayNumber} 
                    onChange={(e) => setSelectedDayNumber(e.target.value)}
                  >
                    {activeTrip.days.map((d) => (
                      <option key={d.dayNumber} value={d.dayNumber}>
                        Day {d.dayNumber}: {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Scheduled Time</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 03:30 PM"
                    value={newActivityTime}
                    onChange={(e) => setNewActivityTime(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Activity / Milestone Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Sunset Cliffside Aperitivo..."
                    value={newActivityTitle}
                    onChange={(e) => setNewActivityTitle(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Category Tag</label>
                  <select 
                    value={newActivityTag} 
                    onChange={(e) => setNewActivityTag(e.target.value)}
                  >
                    <option value="Expedition">Expedition</option>
                    <option value="Culinary">Culinary</option>
                    <option value="Stay">Stay</option>
                    <option value="Culture">Culture</option>
                    <option value="Logistics">Logistics</option>
                  </select>
                </div>

                <button type="submit" className="add-milestone-btn">
                  Add Milestone to Itinerary →
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* 💡 PLAN NEW EXPEDITION MODAL */}
      {isNewTripModalOpen && (
        <div className="new-trip-backdrop" onClick={() => setIsNewTripModalOpen(false)}>
          <div className="new-trip-modal" onClick={(e) => e.stopPropagation()}>
            <button className="new-trip-close-btn" onClick={() => setIsNewTripModalOpen(false)}>✕</button>

            <span className="new-trip-eyebrow">NEW VOYAGE DOSSIER</span>
            <h2 className="new-trip-modal-title">Plan New Expedition</h2>
            <p className="new-trip-modal-sub">Create a bespoke multi-day architectural itinerary.</p>

            <form onSubmit={handleCreateTrip} className="new-trip-form">
              <div className="form-group">
                <label>Expedition Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Santorini Sunset Odyssey"
                  value={newTripTitle}
                  onChange={(e) => setNewTripTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Destination Location</label>
                <input 
                  type="text" 
                  placeholder="e.g. Oia, Santorini, Greece"
                  value={newTripDest}
                  onChange={(e) => setNewTripDest(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Expedition Dates</label>
                <input 
                  type="text" 
                  placeholder="e.g. Dec 10 – Dec 14, 2026"
                  value={newTripDates}
                  onChange={(e) => setNewTripDates(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Duration (Total Days)</label>
                <select 
                  value={newTripDaysCount} 
                  onChange={(e) => setNewTripDaysCount(e.target.value)}
                >
                  <option value={2}>2 Days</option>
                  <option value={3}>3 Days</option>
                  <option value={4}>4 Days</option>
                  <option value={5}>5 Days</option>
                  <option value={7}>7 Days (Full Week)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Cinematic Cover Image URL</label>
                <input 
                  type="url" 
                  value={newTripCover}
                  onChange={(e) => setNewTripCover(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="create-trip-submit-btn">
                <span>Authorize & Initialize Expedition</span>
                <span>→</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default TripsPage;
