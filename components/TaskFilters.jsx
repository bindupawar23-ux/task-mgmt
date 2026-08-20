"use client";

export default function TaskFilters({
    filters,
    setFilters,
}) {
    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
            page: 1,
        });
    };

    return (
        <div className="filters">
            <select
                name="status"
                value={filters.status}
                onChange={handleChange}
            >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">
                    In Progress
                </option>
                <option value="done">Done</option>
            </select>

            <select
                name="priority"
                value={filters.priority}
                onChange={handleChange}
            >
                <option value="">All Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <input
                type="date"
                name="dueDateFrom"
                value={filters.dueDateFrom}
                onChange={handleChange}
            />

            <input
                type="date"
                name="dueDateTo"
                value={filters.dueDateTo}
                onChange={handleChange}
            />

            <button
                type="button"
                onClick={() =>
                    setFilters({
                        status: "",
                        priority: "",
                        dueDateFrom: "",
                        dueDateTo: "",
                        page: 1,
                        limit: 6,
                    })
                }
            >
                Clear
            </button>
        </div>
    );
}