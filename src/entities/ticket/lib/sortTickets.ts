import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import type { Ticket } from '../model/types';

dayjs.locale('ru');

dayjs.extend(customParseFormat);

const MONTHS_PREPOSITIONAL: Record<string, string> = {
  ЯНВАРЬ: 'ЯНВАРЕ',
  ФЕВРАЛЬ: 'ФЕВРАЛЕ',
  МАРТ: 'МАРТЕ',
  АПРЕЛЬ: 'АПРЕЛЕ',
  МАЙ: 'МАЕ',
  ИЮНЬ: 'ИЮНЕ',
  ИЮЛЬ: 'ИЮЛЕ',
  АВГУСТ: 'АВГУСТЕ',
  СЕНТЯБРЬ: 'СЕНТЯБРЕ',
  ОКТЯБРЬ: 'ОКТЯБРЕ',
  НОЯБРЬ: 'НОЯБРЕ',
  ДЕКАБРЬ: 'ДЕКАБРЕ',
};

export interface TicketGroup {
  title: string;
  items: Ticket[];
}
export const groupTicketsByDate = (tickets: Ticket[]): TicketGroup[] => {
  const FORMAT = 'DD.MM.YYYY, HH:mm:ss';
  const sortedTickets = [...tickets].sort((a, b) => {
    return dayjs(b.createdAt, FORMAT).valueOf() - dayjs(a.createdAt, FORMAT).valueOf();
  });
  return sortedTickets.reduce<TicketGroup[]>((groups, ticket) => {
    const ticketDate = dayjs(ticket.createdAt, FORMAT);
    let groupTitle = '';

    if (ticketDate.isSame(dayjs(), 'day')) {
      groupTitle = 'СЕГОДНЯ';
    } else if (ticketDate.isSame(dayjs().subtract(1, 'day'), 'day')) {
      groupTitle = 'ВЧЕРА';
    } else {
      groupTitle = `В ${MONTHS_PREPOSITIONAL[ticketDate.format('MMMM').toLocaleUpperCase()]} ${ticketDate.format('YYYY')}`;
    }

    const existingGroup = groups.find((g) => g.title === groupTitle);
    if (existingGroup) {
      existingGroup.items.push(ticket);
    } else {
      groups.push({ title: groupTitle, items: [ticket] });
    }
    return groups;
  }, []);
};
