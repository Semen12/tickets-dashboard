import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import type { Ticket } from '../model/types';

dayjs.locale('ru');
//расширение dayjs для парсинга формата даты
dayjs.extend(customParseFormat);

//словарь для корректного отображения месяцев с предлогом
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
// функция для группировки заявок по дате
export const groupTicketsByDate = (tickets: Ticket[]): TicketGroup[] => {
  const FORMAT = 'DD.MM.YYYY, HH:mm:ss'; //формат даты
  const sortedTickets = [...tickets].sort((a, b) => { //сортировка заявок по дате
    return dayjs(b.createdAt, FORMAT).valueOf() - dayjs(a.createdAt, FORMAT).valueOf();
  });
  return sortedTickets.reduce<TicketGroup[]>((groups, ticket) => { //группировка заявок по дате
    const ticketDate = dayjs(ticket.createdAt, FORMAT);
    let groupTitle = ''; //заголовок группы

    if (ticketDate.isSame(dayjs(), 'day')) { //если дата совпадает с текущей датой
      groupTitle = 'СЕГОДНЯ';
    } else if (ticketDate.isSame(dayjs().subtract(1, 'day'), 'day')) { //если дата совпадает с предыдущей датой
      groupTitle = 'ВЧЕРА';
    } else {
      groupTitle = `В ${MONTHS_PREPOSITIONAL[ticketDate.format('MMMM').toLocaleUpperCase()]} ${ticketDate.format('YYYY')}`; //если дата не совпадает с текущей или предыдущей датой
    }

    const existingGroup = groups.find((g) => g.title === groupTitle); //поиск группы по заголовку
    if (existingGroup) {
      existingGroup.items.push(ticket); //добавление заявки в группу
    } else {
      groups.push({ title: groupTitle, items: [ticket] }); //создание новой группы
    }
    return groups;
  }, []);
};
