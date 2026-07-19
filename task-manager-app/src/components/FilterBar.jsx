const FILTERS = ['all', 'active', 'completed'];

export default function FilterBar({ filter, onFilterChange, onClearCompleted, hasCompleted }) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <button
        className="clear-btn"
        onClick={onClearCompleted}
        disabled={!hasCompleted}
      >
        Clear completed
      </button>
    </div>
  );
}
