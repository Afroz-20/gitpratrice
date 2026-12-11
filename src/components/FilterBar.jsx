const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
];

function FilterBar({ filter, onChange, onClearDone }) {
  return (
    <div className="filter-bar">
      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? 'active' : ''}
            onClick={() => onChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button className="link-button" onClick={onClearDone}>
        Clear done
      </button>
    </div>
  );
}

export default FilterBar;
