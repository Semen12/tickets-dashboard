
import { PriorityCritical, PriorityHigh, PriorityLow, PriorityMedium } from "@/shared";
import { HStack, Text } from "@chakra-ui/react";
import { TicketPriority } from "../../model/constants";



//компонент для отображения приоритета заявки в таблице
export const PriorityCell = ({ priority }: { priority:TicketPriority}) => {
  if (!priority) return <Text color="gray.400">—</Text>; 

  let icon = null;
  const color = 'gray.500';

  // логика выбора иконки и цвета
  if (priority === TicketPriority.CRITICAL) {
    icon = <PriorityCritical />; 

  } else if (priority === TicketPriority.HIGH) {
    icon = <PriorityHigh />;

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