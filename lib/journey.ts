export interface JourneyStop {
  id: string;
  name: string;
  location: string;
  description: string;
  type: 'start' | 'stop' | 'destination';
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export const journeyStops: JourneyStop[] = [
  {
    id: 'start',
    name: 'The Beginning',
    location: 'Idaho',
    description: 'Where the journey began. Years of building, dreaming, and preparing for the next chapter.',
    type: 'start',
    coordinates: {
      lat: 43.6150,
      lng: -116.2023,
    },
  },
  {
    id: 'stop-1',
    name: 'Through the Mountains',
    location: 'Blue Mountains, Oregon',
    description: 'The caravan of vehicles and dreams crossed through the beautiful Blue Mountains.',
    type: 'stop',
    coordinates: {
      lat: 45.0849,
      lng: -118.0141,
    },
  },
  {
    id: 'stop-2',
    name: 'The Columbia River',
    location: 'Columbia River Gorge',
    description: 'Following the mighty Columbia River, watching the landscape transform.',
    type: 'stop',
    coordinates: {
      lat: 45.7253,
      lng: -121.7300,
    },
  },
  {
    id: 'stop-3',
    name: 'Into Washington',
    location: 'Central Washington',
    description: 'Crossing into the Evergreen State, getting closer to the new home.',
    type: 'stop',
    coordinates: {
      lat: 47.0379,
      lng: -122.9007,
    },
  },
  {
    id: 'destination',
    name: 'The Barn',
    location: 'Olalla, Washington',
    description: 'Home at last. A red barn full of possibilities, surrounded by Pacific Northwest beauty.',
    type: 'destination',
    coordinates: {
      lat: 47.4259,
      lng: -122.5584,
    },
  },
];

export function getJourneyStart(): JourneyStop | undefined {
  return journeyStops.find((stop) => stop.type === 'start');
}

export function getJourneyDestination(): JourneyStop | undefined {
  return journeyStops.find((stop) => stop.type === 'destination');
}

export function getIntermediateStops(): JourneyStop[] {
  return journeyStops.filter((stop) => stop.type === 'stop');
}
