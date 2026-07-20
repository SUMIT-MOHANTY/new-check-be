import React, { useState, useEffect } from 'react';
import { teamsService } from '../../services/teamsService';

const TeamMembers = ({ teamId }) => {
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (teamId) {
      loadMembers();
    }
  }, [teamId]);

  const loadMembers = async () => {
    try {
      const response = await teamsService.getTeamMembers(teamId);
      if (response.success) {
        setMembers(response.data);
      }
    } catch (err) {
      console.error('Error loading team members:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>;
  }

  return (
    <div className="space-y-2">
      {members.map((member) => (
        <div key={member.id} className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-indigo-600">
              {member.first_name[0]}{member.last_name[0]}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">
              {member.first_name} {member.last_name}
            </p>
            <p className="text-xs text-gray-500">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamMembers;
