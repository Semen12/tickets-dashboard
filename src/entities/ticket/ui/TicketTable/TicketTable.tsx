import { useEffect, useState } from 'react';

import { FilterIcon } from '@/shared';
import { Badge, Box, HStack, Span, Table, Text } from '@chakra-ui/react';

import { STATUS_CONFIG, TABLE_HEADERS } from '../../model/constants';
import { useTicketsRepository } from '../../model/tickets-query';
import type { Ticket } from '../../model/types';
import { MetricCell } from './MetricCell';
import { PriorityCell } from './PriorityCell';
import { headerStyle, cellStyle, badgeStyle } from './styles';

export const TicketTable = () => {
  const [dataTable, setDataTable] = useState<Ticket[]>([]);
  const { tickets } = useTicketsRepository();

  useEffect(() => {
    setDataTable(tickets);
  }, []);


  return (

    <Box width="100%" overflowX="auto" borderRadius={'8px 8px 0 0'}>
      <Table.Root size="sm" interactive variant="outline" stickyHeader  >
        <Table.Header >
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
          {dataTable.map((ticket) => (
            <Table.Row key={ticket.id} _hover={{ bg: 'gray.50' }}>
              <Table.Cell css={cellStyle}>{ticket.number}</Table.Cell>
              <Table.Cell css={cellStyle}>
                <Badge bg="#f1f1f1" css={badgeStyle} ml={2}>
                  {ticket.pharmacy.id}
                </Badge>{' '}
                {ticket.pharmacy.name}
              </Table.Cell>
              <Table.Cell css={cellStyle}>{ticket.createdAt.split(' ')[0]}<Span marginLeft={4} color={'#1c1c1c'} opacity={0.3}>{ticket.createdAt.split(' ')[1]} </Span></Table.Cell>
              <Table.Cell css={cellStyle}>
                <PriorityCell priority={ticket.priority} />
              </Table.Cell>
              <Table.Cell css={cellStyle}>{ticket.title}</Table.Cell>
              <Table.Cell css={cellStyle}>{ticket.category}</Table.Cell>
              <Table.Cell css={cellStyle}>{ticket?.specialist ?? '—'}</Table.Cell>
              <Table.Cell css={cellStyle}>
                <MetricCell metric={ticket.reaction} />
              </Table.Cell>
              <Table.Cell css={cellStyle}>
                <MetricCell metric={ticket.decision} />
              </Table.Cell>
              <Table.Cell css={cellStyle}>
                <Badge
                  bg={STATUS_CONFIG[ticket.status].color}
                  color="#1c1c1c"
                  borderRadius="4px"
                  px="6px"
                  py="2px"
                  textTransform="none"
                  fontWeight="400"
                  fontSize="12px"
                  lineHeight="130%"
                >
                  {STATUS_CONFIG[ticket.status].label}
                </Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
};
