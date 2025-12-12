import type { TicketCategory, TicketPriority, TicketStatus } from './constants';

export type MetricStatus = 'running' | 'ok' | 'expired';

export interface TicketMetric {
  time: string;
  status: MetricStatus;
}
//общий интерфейс
export interface TicketBase {
  pharmacy: {
    id: string;
    name: string;
  };
  category: TicketCategory;
  title: string;
  priority: TicketPriority;
}

//для создания заявки
export interface CreateTicketPayload extends TicketBase {
  description: string;
  isWarrantyCase?: boolean;
  files?: File[];
}

//для получения заявки
export interface Ticket extends TicketBase {
  id: string;
  number: string;
  createdAt: string;
  status: TicketStatus;
  specialist?: string;
  reaction?: TicketMetric; 
  decision?: TicketMetric;
}
