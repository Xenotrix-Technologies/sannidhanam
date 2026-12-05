export type PageRoute = 'home' | 'about' | 'services' | 'water-supply' | 'machinery' | 'projects' | 'contact';

export interface WaterSupplyItem {
  id: 'construction-water' | 'drinking-water';
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  enquiryButtonLabel: string;
  whatsappServiceName: string;
  tankerType: string;
  highlights: string[];
  applications: string[];
  deliveryCapacityOptions: string[];
}

export interface FeaturedServiceCardItem {
  id: 'construction-water' | 'drinking-water' | 'skid-machine' | 'red-soil';
  title: string;
  categoryLabel: string;
  badge: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  modalValue: string;
  whatsappUrl: string;
  targetRoute: PageRoute;
  targetSectionId?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  applications: string[];
  keyBenefits: string[];
  recommendedMachinery: string[];
  badge?: string;
}

export interface MachineryItem {
  id: string;
  name: string;
  model: string;
  category: 'excavator' | 'backhoe' | 'bulldozer' | 'tipper' | 'breaker' | 'skid';
  tagline: string;
  description: string;
  image: string;
  available: boolean;
  rentalTypes: string[];
  customWhatsAppMessage?: string;
  specs: {
    operatingWeight?: string;
    enginePower?: string;
    bucketCapacity?: string;
    maxDigDepth?: string;
    bladeCapacity?: string;
    payloadCapacity?: string;
    operatorType: 'Certified Operator Included' | 'Dry/Wet Hire Available' | 'Operator & Site Support Available';
  };
  features: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Excavation' | 'Land Clearing' | 'Foundation' | 'Road Support' | 'Demolition' | 'Materials';
  location: string;
  duration: string;
  image: string;
  scope: string;
  machineryUsed: string[];
  clientType: 'Commercial Developer' | 'Infrastructure Project' | 'Residential Construction' | 'Industrial Park';
}

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  stockLabel?: string;
  description: string;
  image: string;
  imageAlt?: string;
  icon?: string;
  applications: string;
  deliveryUnits?: string[];
  bulkSupplyNote?: string;
  customWhatsAppMessage?: string;
  showQuoteButton?: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  project: string;
  location: string;
  quote: string;
  rating: number;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email?: string;
  serviceOrMachinery: string;
  location: string;
  startDate?: string;
  duration?: string;
  notes?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Machinery' | 'Materials' | 'Services' | 'Water Supply' | 'Booking';
}

