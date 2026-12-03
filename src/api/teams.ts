import type { Team } from '../types/team';

const API_BASE_URL = 'http://localhost:3000/api/teams';

// GET /api/teams → list all teams
export async function getAllTeams(): Promise<Team[]> {
    const res = await fetch(API_BASE_URL);
    if (!res.ok) {
        throw new Error(`Failed to fetch teams: ${res.status} ${res.statusText}`);
    }
    const data: Team[] = await res.json();
    return data;
}

// crud methods to write:
// getTeamById
// createTeam
// replaceTeam
// updateTeam
// deleteTeam
