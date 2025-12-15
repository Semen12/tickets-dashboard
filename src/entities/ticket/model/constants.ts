export enum TicketPriority {
  LOW = 'Низкий',
  MEDIUM = 'Средний',
  HIGH = 'Высокий',
  CRITICAL = 'Критический',
}

export enum TicketStatus {
  NEW = 'new',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
  CLOSED = 'closed',
  REJECTED = 'rejected',
  REWIEW = 'rewiew',
  WAITING_FOR_PARTS = 'waiting_for_parts',
}

export enum TicketCategory {
  SALES_REGISTERS = 'Кассы',
  CHILLERS = 'Холодильники',
  AIR_CONDITIONERS = 'Кондиционеры',
  MEASURING_EQUIPMENT = 'Изм. оборуд.',
  PREMISES = 'Помещения',
  IT = 'Ит',
  PLUMBING = 'Сантехника',
}


// словарь для отображения статуса заявки в таблице
export const STATUS_CONFIG: Partial<Record<TicketStatus, { label: string; color: string }>> = {
  [TicketStatus.NEW]: { label: 'Новая', color: '#f0cdfa' },
  [TicketStatus.IN_PROGRESS]: { label: 'В работе', color: '#ffebb3' },
  [TicketStatus.DONE]: { label: 'Готово', color: '#a2e3a4' },
  [TicketStatus.CLOSED]: { label: 'Закрыто', color: '#f1f1f1' },
   
};

// заголовки таблицы
export const TABLE_HEADERS = [
  { id: 'number', label: 'Номер' },
  { id: 'pharmacy', label: 'Аптека' },
  { id: 'createdAt', label: 'Дата создания' },
  { id: 'priority', label: 'Приоритет' },
  { id: 'title', label: 'Тема' },
  { id: 'category', label: 'Категория' },
  { id: 'specialist', label: 'Техник' },
  { id: 'status', label: 'Статус' },
  { id: 'reaction', label: 'Реакция' },
  { id: 'decision', label: 'Решение' },
];