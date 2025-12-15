import { Badge, Box, Flex, HStack, Text } from '@chakra-ui/react';

import type { Ticket } from '../../model/types';
// Проверь путь к типам
import { PriorityCell } from '../TicketTable/PriorityCell';
import { STATUS_CONFIG } from '../../model/constants';
import { MetricCell } from '../TicketTable/MetricCell';

interface TicketCardProps {
  ticket: Ticket;
  onClick?: () => void; // На случай, если нужно будет кликать по карточке
}

//компонент для отображения заявки на мобильном устройстве (лента карточек)
export const TicketCard = ({ ticket, onClick }: TicketCardProps) => {
  return (
    <Box
      as="article"
      border="1px solid #ddd"
      borderRadius="8px"
      py="15px"
      px="14px"
      h="94px"
      w="100%"
      bg="white"
      cursor="pointer"
      onClick={onClick}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      <Flex justify="space-between" align="center">
        {/* Тема заявки */}
        <Text
          fontFamily="var(--font-family)"
          fontWeight={400}
          fontSize="14px"
          lineHeight="171%"
          color="#1c1c1c"
          truncate 
          maxW="70%"
        >
          {ticket.title || 'Без темы'}
        </Text>

        {/* Приоритет и Статус (Справа) */}
        <HStack gap="8px">
          <PriorityCell priority={ticket.priority} />
          <Badge
            bg={STATUS_CONFIG[ticket.status]?.color}
            color="#1c1c1c"
            borderRadius="4px"
            px="6px"
            py="2px"
            textTransform="none"
            fontWeight="500"
            fontSize="14px"
            lineHeight="130%"
            height={'24px'}
          >
            {STATUS_CONFIG[ticket.status]?.label}
          </Badge>
        </HStack>
      </Flex>

      {/*  НИЖНИЙ РЯД  */}
      <Flex justify="space-between" align="center">
        {/* Номер и Адрес (Слева) */}
        <HStack gap="8px" overflow="hidden">
          <Badge
            bg="#f1f1f1" 
            color="#1c1c1c"
            borderRadius="4px"
            py="3px"
            px="5px"
            h="24px"
            fontSize="12px"
            fontWeight="500"
            fontFamily={'var(--second-family)'}
          >
            {ticket.number}
          </Badge>

          <Text
            fontFamily="var(--font-family)"
            fontWeight={500}
            fontSize="12px"
            lineHeight="167%"
            color="#a4a4a4"
            truncate
          >
            
            {ticket.pharmacy?.address || 'Адрес не указан'}
          </Text>
        </HStack>


        <Box>
       
         <MetricCell metric={ticket.decision} />
        </Box>
      </Flex>
    </Box>
  );
};
