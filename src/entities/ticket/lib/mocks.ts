import { TicketCategory, TicketPriority, TicketStatus } from "../model/constants";
import type { Ticket } from "../model/types";
//моковые данные для заявок
export const CURRENT_USER_ID = 'user-123'; //ID текущего пользователя

export const MOCK_TICKETS: Ticket[] = [ //массив заявок
  {
    id: '1',
    number: 'КС-0002',
    pharmacy: { id: '065', address: 'Геленджик, Островского 7' },
    createdAt: '20.07.2025, 12:35:45',
    priority: TicketPriority.HIGH,
    title: 'Поломка кассы',
    category: TicketCategory.SALES_REGISTERS,
    status: TicketStatus.NEW,
  
    reaction: { time: '02:48', status: 'running' }, 

  },
  {
    id: '2',
    number: 'ХЛ-0002',
    pharmacy: { id: '150',  address: 'Кореновск, Красная 108' },
    createdAt: '20.07.2025, 12:35:45',
    priority: TicketPriority.MEDIUM,
    title: 'Холодильник сильно гудит',
    category: TicketCategory.CHILLERS,
    specialist: 'Федоровский Н.',
    status: TicketStatus.IN_PROGRESS,
    reaction: { time: '05:01', status: 'ok' },      
    decision: { time: '01:35:34', status: 'running' } 
  },
  {
    id: '3',
    number: 'КН-0002',
    pharmacy: { id: '045',  address: 'Тимашевск, Интернац 3Б' },
    createdAt: '20.07.2025, 12:35:45',
    priority: TicketPriority.LOW,
    title: 'Конденсат на внутреннем блоке',
    category: TicketCategory.AIR_CONDITIONERS,
    specialist: 'Максимов П.',
    status: TicketStatus.DONE,
    reaction: { time: '05:01', status: 'ok' },
    decision: { time: '02:30:17', status: 'ok' }
  },
  {
    id: '4',
    number: 'ИЗ-0002',
    pharmacy: { id: '164',  address: 'РнД, Сельмаш 92' },
    createdAt: '20.07.2025, 12:35:45',
   
    priority: TicketPriority.CRITICAL, 
    title: 'Нужно поверить гигрометр',
    category: TicketCategory.MEASURING_EQUIPMENT,
    specialist: 'Алексеев М.',
    status: TicketStatus.DONE,
    reaction: { time: '05:01', status: 'ok' },
    decision: { time: '02:30:17', status: 'ok' }
  },
  {
    id: '5',
    number: 'ПО-0002',
    pharmacy: { id: '190', address: 'Геленджик, Душистая 24' },
    createdAt: '20.07.2025, 12:35:45',
    priority: TicketPriority.HIGH,
    title: 'Заметили крыс у входа',
    category: TicketCategory.PREMISES,
    specialist: 'Сидоров Е.',
    status: TicketStatus.CLOSED,
    reaction: { time: '05:01', status: 'ok' },
    decision: { time: '02:30:17', status: 'ok' }
  },
  {
    id: '6',
    number: 'ИТ-0002',
    pharmacy: { id: '267',  address: 'Анапа, Парковая 67к2' },
    createdAt: '20.07.2025, 12:35:45',
    priority: TicketPriority.HIGH,
    title: 'Нужен новый компьютер',
    category: TicketCategory.IT,
    specialist: 'Китов Я.',
    status: TicketStatus.CLOSED,
    reaction: { time: '05:01', status: 'ok' },
    decision: { time: '02:30:17', status: 'ok' }
  },
  {
    id: '7',
    number: 'СА-0002',
    pharmacy: { id: '150',  address: 'Кореновск, Красная 108' },
    createdAt: '20.07.2025, 12:35:45',
    priority: TicketPriority.MEDIUM,
    title: 'Унитаз перестал смывать',
    category: TicketCategory.PLUMBING,
    specialist: 'Малахов Н.',
    status: TicketStatus.DONE,
    reaction: { time: '05:01', status: 'ok' },
 
    decision: { time: '02:30:17', status: 'expired' } 
  },
];