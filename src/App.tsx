import GameCard from "./GameCard.tsx";
import {useEffect, useState} from "react";
import type {Game} from "./types/game.ts";


const App = () => {

    const [games, setGames] = useState<Array<Game>>([]);
    // todo allow users to swtich teams
    const [team, setTeam] = useState<string>("DAL");

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const response = await fetch(`/nhl-api/v1/club-schedule-season/${team}/now`);
                const responseBody = await response.json();
                setGames(responseBody.games || []);
                console.log(responseBody);
            } catch (e) {
                console.error("there was an issue fetching", e)
            }
        }

        void fetchGames();
    }, [team])

    return (
        <div className="min-h-screen bg-white">
            <header className="bg-primary-500 text-white shadow-lg sticky top-0 z-50">
                <div className="w-full px-2">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex-shrink-0">
                            <h1 className="text-xl font-bold whitespace-nowrap">NHL Schedules</h1>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <h2 className="text-3xl font-bold">Dallas Stars</h2>
                        </div>
                        <div className="flex-shrink-0 w-24"></div>
                    </div>
                </div>
            </header>

            {/* todo grid or flex?*/}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="text-center text-black">
                    {games.map(game => <GameCard key={game.id} game={game}/>)}
                </div>
            </main>
        </div>
    )
}

export default App
