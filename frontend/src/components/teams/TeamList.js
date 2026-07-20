import React, { useState, useEffect } from 'react';
import { teamsService } from '../../services/teamsService';

const TeamList = () => {
  const [teams, setTeams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    try {
      setIsLoading(true);
      const response = await teamsService.getTeams();
      if (response.success) {
        setTeams(response.data);
      } else {
        setError('Failed to load teams');
      }
    } catch (err) {
      setError('Network error while loading teams');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Teams</h2>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {teams.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No teams found.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teams.map((team) => (
            <div key={team.id} className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">{team.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{team.description}</p>
              <div className="text-sm text-gray-500">
                {team.members?.length || 0} member(s)
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeamList;
