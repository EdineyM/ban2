export interface User {
  id?: string;
  email: string;
  password?: string;
  name: string;
  phone: string;
  cpf: string;
  role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT' | 'SPEAKER';
  organization?: string;
  biography?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id?: string;
  name: string;
  description: string;
  icon?: string;
}

export interface Location {
  id?: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  capacity: number;
  latitude?: number;
  longitude?: number;
}

export interface Event {
  id?: string;
  name: string;
  description: string;
  imageUrl?: string;
  startDate: string;
  endDate: string;
  organizer: User;
  category: Category;
  location: Location;
  maxParticipants: number;
  status: 'DRAFT' | 'PUBLISHED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  requiresTicket: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Ticket {
  id?: string;
  event: Event;
  type: string;
  description: string;
  price: number;
  quantity: number;
  availableQuantity: number;
  active: boolean;
}

export interface Registration {
  id?: string;
  event: Event;
  participant: User;
  ticket?: Ticket;
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CANCELLED';
  qrCode?: string;
  checkedInAt?: string;
  certificateIssued?: boolean;
  certificateUrl?: string;
  registeredAt?: string;
}

export interface Schedule {
  id?: string;
  event: Event;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  speaker?: User;
  room: string;
  type: 'TALK' | 'WORKSHOP' | 'PANEL' | 'KEYNOTE' | 'BREAK' | 'NETWORKING' | 'OTHER';
}

export interface Stand {
  id?: string;
  event: Event;
  companyName: string;
  description: string;
  logoUrl?: string;
  contactEmail: string;
  contactPhone: string;
  website?: string;
  standNumber: string;
  category: string;
}

export interface Lead {
  id?: string;
  stand: Stand;
  participant: User;
  event: Event;
  notes?: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'LOST';
  capturedAt?: string;
}

export interface Evaluation {
  id?: string;
  event: Event;
  participant: User;
  rating: number;
  comment?: string;
  organizationRating?: number;
  contentRating?: number;
  locationRating?: number;
  evaluatedAt?: string;
}
