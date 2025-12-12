
import { AcuteIcon, DoneIcon, ErrorIcon } from "@/shared";
import { HStack, Text } from "@chakra-ui/react";
import type { TicketMetric } from "../../model/types";

// Вспомогательный компонент (можно прямо в этом файле)
export const MetricCell = ({ metric }: { metric?: TicketMetric }) => {
  if (!metric) return <Text color="gray.400">—</Text>;

  let icon = null;
  let color = 'gray.500';

  // Логика выбора иконки и цвета
  if (metric.status === 'ok') {
    icon = <DoneIcon />; // Твоя зеленая галочка
    color = 'green.500';
  } else if (metric.status === 'expired') {
    icon = <ErrorIcon />; // Твой красный знак
    color = 'red.500';
  } else if (metric.status === 'running') {
     icon = <AcuteIcon />;
     color = 'black';
  }

  return (
    <HStack gap={1} color={color}>
      {icon}
      <Text>{metric.time}</Text>
    </HStack>
  );
};