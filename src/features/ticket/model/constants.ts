import { TicketStatus } from "@/entities";
import type { FilterTab } from "../ui/TicketFilters/TicketFilters";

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