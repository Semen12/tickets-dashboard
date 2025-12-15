// Общие типы, описывающие сущность заявки и полезные нагрузки для мокового api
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
    address: string;
  };
  category: TicketCategory;
  title: string;
  priority: TicketPriority;
  userId?: string;
  description?: string;
}

//для создания заявки
export interface CreateTicketPayload extends TicketBase {
  isWarrantyCase?: boolean;
  files?: File[];
}

//для получения заявки
export interface Ticket extends TicketBase, CreateTicketPayload {
  id: string;
  number: string;
  createdAt: string;
  status: TicketStatus;
  specialist?: string;
  reaction?: TicketMetric;
  decision?: TicketMetric;
}
