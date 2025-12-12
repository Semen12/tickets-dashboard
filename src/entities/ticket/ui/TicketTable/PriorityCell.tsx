
import { PriorityCritical, PriorityHigh, PriorityLow, PriorityMedium } from "@/shared";
import { HStack, Text } from "@chakra-ui/react";
import { TicketPriority } from "../../model/constants";




export const PriorityCell = ({ priority }: { priority:TicketPriority}) => {
  if (!priority) return <Text color="gray.400">—</Text>;

  let icon = null;
  let color = 'gray.500';

  // Логика выбора иконки и цвета
  if (priority === TicketPriority.CRITICAL) {
    icon = <PriorityCritical />; // Твоя зеленая галочка

  } else if (priority === TicketPriority.HIGH) {
    icon = <PriorityHigh />; // Твой красный знак

  }else if(priority === TicketPriority.MEDIUM) {
     icon = <PriorityMedium />;

  } else if (priority === TicketPriority.LOW) {
     icon = <PriorityLow />; 

  }

  return (
    <HStack gap={3} color={color}>
      {icon}
      <Text>{priority}</Text>
    </HStack>
  );
};