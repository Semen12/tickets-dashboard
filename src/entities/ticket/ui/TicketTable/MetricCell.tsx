import { AcuteIcon, DoneIcon, ErrorIcon } from '@/shared';
import { HStack, Icon, Text } from '@chakra-ui/react';

import type { TicketMetric } from '../../model/types';

//компонент для отображения времени и статуса заявки в таблице
export const MetricCell = ({ metric }: { metric?: TicketMetric }) => {
  if (!metric) return <Text color="gray.400">—</Text>; //если заявка не имеет времени и статуса, то отображаем тире

  let icon = null; //иконка
  

  let color = 'gray.500'; 

  // Логика выбора иконки и цвета
  if (metric.status === 'ok') {
    icon = <DoneIcon />;
    color = 'green.500';
  } else if (metric.status === 'expired') {
    icon = <ErrorIcon />;
    color = '#b93c3c';
  } else if (metric.status === 'running') {
    icon = <AcuteIcon />;
    color = '#1c1c1c';
  }


  return (
    <HStack
      gap={1}
      color={color}
      
    >
      {icon}
      <Text>{metric.time}</Text>
    </HStack>
  );
};
