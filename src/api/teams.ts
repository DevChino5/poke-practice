import type { Team } from '../types/team';

const API_BASE_URL = 'http://localhost:3000/api/teams';

// GET /api/teams -> list all teams
export async function getAllTeams(): Promise<Team[]> {
    const res = await fetch(API_BASE_URL);
    if (!res.ok) {
        throw new Error(`Failed to fetch teams: ${res.status} ${res.statusText}`);
    }
    const data: Team[] = await res.json();
    return data;
}

// GET /api/teams/1 -> get team by ID
export async function getTeamById(id: number): Promise<Team> {
    const res = await fetch(`${API_BASE_URL}/${id}`);
    if (!res.ok) {
        throw new Error(`Failed to fetch Pokemon Team: ${res.status} ${res.statusText}`);
    }
    const data: Team = await res.json();
    return data;
}

// CREATE /api/teams/newteam -> create new team
//export async function createTeam(   ) 

// crud methods to write:
// createTeam
// replaceTeam?
// updateTeam
// deleteTeam
