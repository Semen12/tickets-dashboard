
import { FilterIcon } from '@/shared';
import { Badge, Box, Center, HStack, Icon, Span, Table, Text, VStack } from '@chakra-ui/react';

import { STATUS_CONFIG, TABLE_HEADERS } from '../../model/constants';
import type { Ticket } from '../../model/types';
import { MetricCell } from './MetricCell';
import { PriorityCell } from './PriorityCell';
import { badgeStyle, cellStyle, headerStyle } from './styles';
import { LuServerOff } from 'react-icons/lu';

interface TicketTableProps {
  dataTable: Ticket[];
}
//компонент для отображения таблицы заявок
export const TicketTable = ({ dataTable }: TicketTableProps) => {
  return (
    <Box width="100%" overflowX="auto" borderRadius={'8px 8px 0 0'}>
      <Table.Root size="sm" interactive variant="outline" stickyHeader>
        <Table.Header>
          <Table.Row bg="#f1f1f1">
            {TABLE_HEADERS.map((header) => (
              <Table.ColumnHeader key={header.id} css={headerStyle} py={3}>
                <HStack
                  gap="4px"
                  display={'flex'}
                  alignItems={'center'}
                  justifyContent={'space-between'}
                >
                  <Text as="span">{header.label}</Text>
                  <FilterIcon />
                </HStack>
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {!dataTable || dataTable.length === 0 ? (
            <Table.Row>
              {/* одна большая ячейка */}
              <Table.Cell colSpan={10} height="200px">
                <Center height="100%">
                  <VStack gap={4}>
                    <Icon as={LuServerOff} boxSize="100px" color="gray.300" />
                    <VStack gap={1}>
                      <Text color="gray.600" fontWeight="500">
                        Упс... Заявок не найдено
                      </Text>
                      <Text color="gray.400" fontSize="sm">
                        Попробуйте изменить параметры фильтрации
                      </Text>
                    </VStack>
                  </VStack>
                </Center>
              </Table.Cell>
            </Table.Row>
          ) : (
            //отображение заявок в таблице
            dataTable.map((ticket) => (
              <Table.Row key={ticket.id} _hover={{ bg: 'gray.50' }}>
                <Table.Cell css={cellStyle}>{ticket.number}</Table.Cell>
                {/* номер заявки */}
                <Table.Cell css={cellStyle}>
                  <Badge bg="#f1f1f1" css={badgeStyle} ml={2}>
                    {ticket.pharmacy.id}
                  </Badge>{' '}
                  {ticket.pharmacy.address}
                </Table.Cell>
                {/* дата создания заявки */}
                <Table.Cell css={cellStyle}>
                  {ticket.createdAt.split(' ')[0]}
                  <Span marginLeft={4} color={'#1c1c1c'} opacity={0.3}>
                    {ticket.createdAt.split(' ')[1]}{' '}
                  </Span>
                </Table.Cell>
                {/* приоритет заявки */}
                <Table.Cell css={cellStyle}>
                  <PriorityCell priority={ticket.priority} />
                </Table.Cell>
                {/* тема заявки */}
                <Table.Cell css={cellStyle}>{ticket.title}</Table.Cell>
                {/* категория заявки */}
                <Table.Cell css={cellStyle}>{ticket.category}</Table.Cell>
                {/* специалист заявки */}
                <Table.Cell css={cellStyle}>{ticket?.specialist ?? '—'}</Table.Cell>
                {/* время реакции заявки */}
                <Table.Cell css={cellStyle}>
                  <MetricCell metric={ticket.reaction} />
                </Table.Cell>
                {/* время решения заявки */}
                <Table.Cell css={cellStyle}>
                  <MetricCell metric={ticket.decision} />
                </Table.Cell>
                {/* статус заявки */}
                <Table.Cell css={cellStyle}>
                  <Badge
                    bg={STATUS_CONFIG[ticket.status]?.color}
                    color="#1c1c1c"
                    borderRadius="4px"
                    px="6px"
                    py="2px"
                    textTransform="none"
                    fontWeight="400"
                    fontSize="12px"
                    lineHeight="130%"
                  >
                    {STATUS_CONFIG[ticket.status]?.label}
                  </Badge>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table.Root>
    </Box>
  );
};
