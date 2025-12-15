import { Box, HStack, Span, Text, VStack } from '@chakra-ui/react';

// экран предупреждений, возвращает обычный список
export const WarningsView = () => {
  return (
    <VStack gap={4} align="stretch">
      <Box bg="yellow.50" p={4} borderRadius="md">
        <HStack mb={2}>
          <Span>⚠</Span>
          <Text>Заявка нужна, если:</Text>
        </HStack>
        <VStack align="start" gap={1} pl={4} as="ul" listStyleType="disc">
          <Text as="li">
            температура в камере выше допустимой нормы (+2…+8 °C) и не восстанавливается;
          </Text>
          <Text as="li">оборудование издаёт необычные шумы (гул, стук, вибрация);</Text>
          <Text as="li">есть ошибка на дисплее или аварийный сигнал;</Text>
          <Text as="li">дверь не закрывается/сломаны уплотнители;</Text>
          <Text as="li">
            холодильник не включается или выключается самопроизвольно.
          </Text>
        </VStack>
      </Box>
      <Box bg="red.50" p={4} borderRadius="md">
        <HStack mb={2}>
          <Span>❌</Span>
          <Text>Заявку создавать не нужно, если:</Text>
        </HStack>
        <VStack align="start" gap={1} pl={4} as="ul" listStyleType="disc">
          <Text as="li">
            просто загружено много товара, и температура временно повысилась;
          </Text>
          <Text as="li">
            дверь была оставлена открытой, и холодильник «догоняет» температуру;
          </Text>
          <Text as="li">
            требуется только разморозка (согласно регламенту её выполняет персонал аптеки).
          </Text>
        </VStack>
      </Box>
    </VStack>
  );
};


