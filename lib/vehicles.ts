export interface Vehicle {
  slug: string;
  name: string;
  type: 'military' | 'project' | 'classic';
  description: string;
  specs: {
    year?: string;
    make?: string;
    model?: string;
    status: 'running' | 'in-progress' | 'planned';
  };
  buildStory: string;
  images: string[]; // Placeholder paths
}

export const vehicles: Vehicle[] = [
  {
    slug: 'british-humvee',
    name: 'British Humvee',
    type: 'military',
    description: 'A rugged British military utility vehicle, ready for any terrain.',
    specs: {
      year: '1990s',
      make: 'British Military',
      model: 'Land Rover Defender',
      status: 'running',
    },
    buildStory: 'This beast came from overseas and has stories to tell. Built for the harshest conditions, it now calls the barn home.',
    images: ['/vehicles/british-humvee-1.jpg'],
  },
  {
    slug: 'usa-military-vehicle',
    name: 'USA Military Vehicle',
    type: 'military',
    description: 'American military engineering at its finest.',
    specs: {
      year: '1980s',
      make: 'AM General',
      model: 'M998 HMMWV',
      status: 'running',
    },
    buildStory: 'This American workhorse has served its country and now serves the homestead. A true piece of history.',
    images: ['/vehicles/usa-military-1.jpg'],
  },
  {
    slug: 'project-car-1',
    name: 'Project Car 1',
    type: 'project',
    description: 'A diamond in the rough, waiting to be polished.',
    specs: {
      status: 'in-progress',
    },
    buildStory: 'Every builder needs a project. This one is getting the full treatment - patience and passion required.',
    images: ['/vehicles/project-1.jpg'],
  },
  {
    slug: 'project-car-2',
    name: 'Project Car 2',
    type: 'project',
    description: 'Another vision taking shape in the workshop.',
    specs: {
      status: 'planned',
    },
    buildStory: 'The next big project. Plans are drawn, parts are sourced, and the dream is taking shape.',
    images: ['/vehicles/project-2.jpg'],
  },
  {
    slug: 'classic-truck',
    name: 'Classic Truck',
    type: 'classic',
    description: 'A timeless beauty from a simpler era.',
    specs: {
      year: '1960s',
      make: 'Ford',
      model: 'F-100',
      status: 'running',
    },
    buildStory: 'They don\'t make them like this anymore. Restored with love and respect for the original craftsmanship.',
    images: ['/vehicles/classic-truck-1.jpg'],
  },
];

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getVehiclesByType(type: Vehicle['type']): Vehicle[] {
  return vehicles.filter((v) => v.type === type);
}
