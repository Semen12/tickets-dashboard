import { TicketCategory, TicketPriority, TicketStatus } from "@/entities";
import type { FilterTab } from "../ui/TicketFilters/TicketFilters";
import { createListCollection } from "@chakra-ui/react";
import { PRIORITY_ICONS } from "./icons";
// словарь для отображения статуса заявки в фильтрах (табах)
export const FILTER_OPTS: { label: string; value: FilterTab  }[] = [
  { label: 'Новые', value: TicketStatus.NEW },
 { label: 'Отклонены', value: TicketStatus.REJECTED }, 
 {label: 'На рассмотрении', value: TicketStatus.REWIEW}, 
  { label: 'В работе', value: TicketStatus.IN_PROGRESS },
  {label:"Ожидают запчасти",value:TicketStatus.WAITING_FOR_PARTS},
  { label: 'Готовы', value: TicketStatus.DONE },
  { label: 'Закрыты', value: TicketStatus.CLOSED },
  { label: 'Все статусы', value: 'all' },

];

// словарь с описаниями для каждого приоритета
export const PRIORITY_META: Record<string, { description: string; icon: React.ReactNode }> = {
  LOW: {
    description: 'не требует срочного вмешательства',
    icon: PRIORITY_ICONS.LOW,
  },
  MEDIUM: {
    description: 'влияет на эффективность, но не стопорит',
    icon: PRIORITY_ICONS.MEDIUM,
  },
  HIGH: {
    description: 'риск потери товара или простоя',
    icon: PRIORITY_ICONS.HIGH,
  },
  CRITICAL: {
    description: 'бизнес остановлен, нужна реакция',
    icon: PRIORITY_ICONS.CRITICAL,
  },
};

export const categoryCollection = createListCollection({
  items: Object.entries(TicketCategory).map(([key, value]) => ({
    label: value,
    value: key,
  })),
});

export const priorityCollection = createListCollection({
  items: Object.entries(TicketPriority).map(([key, value]) => ({
    label: value,
    value: key,
    ...PRIORITY_META[key],
  })),
});


export const pharmaciesCollection = createListCollection({
  items: [
    { label: 'Геленджик, Островского 7', value: '065' },
    { label: 'Кореновск, Красная 108', value: '150' },
    { label: 'Тимашевск, Интернациональная 3Б', value: '045' },
    { label: 'РнД, Сельмаш 92', value: '164' },
  ],
});