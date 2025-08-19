export type LocalizedText = {
  default: string;
  fr?: string;
  es?: string;
};

export type LocalizedTextWithPreposition = {
  default: string;
  fr: string;
};

export type Venue = {
  default: string;
  fr?: string;
  es?: string;
};

export type TvBroadcast = {
  id: number;
  market: string;
  countryCode: string;
  network: string;
  sequenceNumber: number;
};

export type Team = {
  id: number;
  commonName: LocalizedText;
  placeName: LocalizedText;
  placeNameWithPreposition: LocalizedTextWithPreposition;
  abbrev: string;
  logo: string;
  darkLogo: string;
  awaySplitSquad?: boolean;
  homeSplitSquad?: boolean;
  radioLink: string;
  airlineLink?: string;
  airlineDesc?: string;
  hotelLink?: string;
  hotelDesc?: string;
};

export type PeriodDescriptor = {
  maxRegulationPeriods: number;
};

export type Game = {
  id: number;
  season: number;
  gameType: number;
  gameDate: string;
  venue: Venue;
  neutralSite: boolean;
  startTimeUTC: string;
  easternUTCOffset: string;
  venueUTCOffset: string;
  venueTimezone: string;
  gameState: string;
  gameScheduleState: string;
  tvBroadcasts: TvBroadcast[];
  awayTeam: Team;
  homeTeam: Team;
  periodDescriptor: PeriodDescriptor;
  ticketsLink: string;
  ticketsLinkFr: string;
  gameCenterLink: string;
};