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

// POST /api/teams -> create new team
export async function createTeam(newTeam: Omit<Team, 'id'>): Promise<Team> {
    const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTeam),
    });
    if (!res.ok){
        throw new Error(`Failed to create new team: ${res.status} ${res.statusText}`);
    }
    const data: Team = await res.json();
    return data;
} 

export async function addNewTeam(addTeam: Omit<Team, 'id'>): Promise<Team | Error> {
    const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(addTeam)
    });
    if (res.ok) {
        try{
            const data = await res.json();
            return data
        } catch (error){
            //invalid json error
            return new Error(`Failed to parse new team: ${error}`)
        }
    }
        // server rejected
        return new Error(`Failed to create team: ${res.status} ${res.statusText}`);
}


// crud methods to write:
// createTeam
// replaceTeam?
// updateTeam
// deleteTeam
