if (onFiltersChange && typeof onFiltersChange === 'function') {
      onFiltersChange(updatedFilters);
    }
  };

  const handleScopeChange = (scope) => {
    handleFilterChange('scope', scope);
  };

  const handleSearchChange = (e) => {
    if (e && e.target) {
      handleFilterChange('searchTerm', e.target.value);
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      dateRange: 'all',
      activityType: 'all',
      project: 'all',
      user: 'all',
      scope: 'team',
      searchTerm: ''
    };
    setLocalFilters(clearedFilters);
    
    if (onFiltersChange && typeof onFiltersChange === 'function') {
      onFiltersChange(clearedFilters);
    }
  };

  const handleExport = () => {
    if (onExport && typeof onExport === 'function') {
      onExport(localFilters);
    }
  };

  const isFiltered = Object.entries(localFilters).some(([key, value]) => {
    if (key === 'scope') return value !== 'team';
    if (key === 'searchTerm') return value !== '';
    return value !== 'all';
  });

  return (
    <div className="activity-filters">
      <div className="filters-header">
        <div className="scope-tabs">
          <button
            className={`scope-tab ${localFilters.scope === 'my' ? 'active' : ''}`}
            onClick={() => handleScopeChange('my')}
            type="button"
          >
            My Activity
          </button>
          <button
            className={`scope-tab ${localFilters.scope === 'team' ? 'active' : ''}`}
            onClick={() => handleScopeChange('team')}
            type="button"
          >
            Team Activity
          </button>
        </div>
        
        <div className="filter-actions">
          {isFiltered && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleClearFilters}
            >
              Clear Filters
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
          >
            Export CSV
          </Button>
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <Input
            type="text"
            placeholder="Search activities..."
            value={localFilters.searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <Select
            options={dateRangeOptions}
            value={localFilters.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
            placeholder="Select date range"
          />
        </div>

        <div className="filter-group">
          <Select
            options={activityTypeOptions}
            value={localFilters.activityType}
            onChange={(value) => handleFilterChange('activityType', value)}
            placeholder="Select activity type"
          />
        </div>

        <div className="filter-group">
          <Select
            options={projectOptions}
            value={localFilters.project}
            onChange={(value) => handleFilterChange('project', value)}
            placeholder="Select project"
            disabled={projectOptions.length <= 1}
          />
        </div>

        <div className="filter-group">
          <Select
            options={userOptions}
            value={localFilters.user}
            onChange={(value) => handleFilterChange('user', value)}
            placeholder="Select user"
            disabled={userOptions.length <= 1}
          />
        </div>
      </div>

      <style jsx>{`
        .activity-filters {
          background: white;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 24px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .filters-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .scope-tabs {
          display: flex;
          gap: 8px;
        }

        .scope-tab {
          padding: 8px 16px;
          background: transparent;
          border: 1px solid #e0e0e0;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          color: #666;
          transition: all 0.2s ease;
        }

        .scope-tab:hover {
          background: #f5f5f5;
          border-color: #d0d0d0;
        }

        .scope-tab.active {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }

        .filter-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .filters-row {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
          gap: 16px;
          align-items: end;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .search-input {
          width: 100%;
        }

        @media (max-width: 768px) {
          .filters-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .scope-tabs {
            justify-content: center;
          }

          .filter-actions {
            justify-content: center;
          }

          .filters-row {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        @media (max-width: 1200px) and (min-width: 769px) {
          .filters-row {
            grid-template-columns: 2fr 1fr 1fr;
            gap: 12px;
          }

          .filter-group:nth-child(4),
          .filter-group:nth-child(5) {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
};

export default ActivityFilters;