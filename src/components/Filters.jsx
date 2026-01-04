function Filters({ filters, setFilters, products }) {
  const categories = ["all", ...new Set(products.map(p => p.category))];

  return (
    <div>
      <input
        placeholder="Search product"
        value={filters.search}
        onChange={e =>
          setFilters({ ...filters, search: e.target.value })
        }
      />

      <select
        value={filters.category}
        onChange={e =>
          setFilters({ ...filters, category: e.target.value })
        }
      >
        {categories.map(cat => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={e =>
          setFilters({ ...filters, sort: e.target.value })
        }
      >
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button
        onClick={() =>
          setFilters({ search: "", category: "all", sort: "" })
        }
      >
        Clear
      </button>
    </div>
  );
}

export default Filters;
