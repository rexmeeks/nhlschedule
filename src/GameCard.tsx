import type {Game} from "./types/game";

type GameCardProps = {
    game: Game;
}

// todo add maps link for venues
const GameCard = ({game}: GameCardProps) => {

    const {homeTeam, awayTeam} = game;
    const gameDateTime = new Date(game.startTimeUTC);
    const awayTeamName = `${awayTeam.placeName.default} ${awayTeam.commonName.default}`
    const homeTeamName = `${homeTeam.placeName.default} ${homeTeam.commonName.default}`

    // Format date and time in user's timezone
    const gameDate = gameDateTime.toLocaleDateString([], {dateStyle: "long"});
    const gameTime = gameDateTime.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short'
    });

    return (
        <div
            className="max-w-full border shadow shadow-gray-300 flex flex-col p-2">
            <div className="text-left mb-1">{gameDate} • {gameTime}</div>
            <div className="flex flex-row justify-center p-1">
                <div className="flex flex-col items-center">
                    <div>{awayTeamName}</div>
                    <img className="w-16 h-16 lg:w-24 lg:h-24" src={`${awayTeam.logo}`}
                         alt={`Logo for ${awayTeamName}`}/>
                </div>
                <div className="content-center px-4">@</div>
                <div className="flex flex-col items-center">
                    <div>{homeTeamName}</div>
                    <img className="w-16 h-16 lg:w-24 lg:h-24" src={`${homeTeam.logo}`}
                         alt={`Logo for ${homeTeamName}`}/>
                </div>
            </div>
            <hr/>
            <div className="flex flex-col items-start mt-1">
                <div>Venue: {game.venue.default}</div>
                <div>Tickets: <a href={`${game.ticketsLink}`}
                                 className="text-blue-600 visited:text-purple-700 hover:cursor-pointer hover:underline">Purchase
                    here</a></div>
            </div>
        </div>
    )
}

export default GameCard;