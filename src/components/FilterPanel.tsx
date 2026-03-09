import React from 'react';

interface FilterPanelProps {
    filter: string;
    setFilter: React.Dispatch<React.SetStateAction<string>>;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filter, setFilter }) => {
    const filters = ['All', 'Engineer', 'Developer', 'Designer'];

    return (
        <div className="filter-panel">
            {filters.map((f) => (
                <button
                    key={f}
                    className={filter === f ? 'active' : ''}
                    onClick={() => setFilter(f)}
                >
                    {f}
                </button>
            ))}
        </div>
    );
};

export default FilterPanel;
