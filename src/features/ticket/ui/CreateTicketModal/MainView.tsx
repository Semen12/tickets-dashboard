import { Controller, type Control, type UseFormRegister } from 'react-hook-form';
import { LuFolder, LuPlus, LuX } from 'react-icons/lu';
import {
  Badge,
  Box,
  Button,
  Checkbox,
  HStack,
  Icon,
  Input,
  Portal,
  Select,
  SimpleGrid,
  Span,
  Text,
  Textarea,
  VStack,
} from '@chakra-ui/react';

import { FilePreviewIcon } from './FilePreviewIcon';
import { ImageIcon, LuHelpCircle } from '@/shared';
import { categoryCollection, pharmaciesCollection, priorityCollection } from '../../model/constants';

interface CreateTicketFormValues {
  pharmacyId: string[];
  title: string;
  category: string[];
  priority: string[];
  description: string;
  isWarranty: boolean;
  files: File[];
}

interface MainViewProps {
  control: Control<CreateTicketFormValues>;
  register: UseFormRegister<CreateTicketFormValues>;
  isEditingPharmacy: boolean;
  setIsEditingPharmacy: (value: boolean) => void;
  showRefrigeratorWarnings: boolean;
  currentPharmacy:
    | {
        value: string;
        label: string;
      }
    | undefined;
  setCurrentView: (view: 'main' | 'warnings' | 'files') => void;
  uploadedFiles: File[];
  getRootProps: () => any;
  isDragActive: boolean;
  removeFile: (index: number) => void;
  open: () => void;
}

export const MainView = ({
  control,
  register,
  isEditingPharmacy,
  setIsEditingPharmacy,
  showRefrigeratorWarnings,
  currentPharmacy,
  setCurrentView,
  uploadedFiles,
  getRootProps,
  isDragActive,
  removeFile,
  open,
}: MainViewProps) => {
  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap={8}>
      <VStack gap={6} align="stretch">
        <Box>
          <Text mb={2} fontWeight="400">
            Аптека
          </Text>

          {isEditingPharmacy ? (
            <HStack
              border="1px solid #ebebeb"
              borderColor="gray.200"
              borderRadius="md"
              p={2}
              justify="space-between"
              bg="white"
            >
              <HStack overflow="hidden">
                <Box
                  fontWeight="600"
                  bg="#fefefe"
                  px={2}
                  border="0.50px solid #ebebeb"
                  borderRadius="4px"
                  padding="2px"
                  flexShrink={0}
                >
                  {currentPharmacy?.value || '–'}
                </Box>
                <Text truncate>
                  {currentPharmacy?.label || 'Выберите аптеку от которой исходит заявка'}
                </Text>
              </HStack>
              <Button
                size="xs"
                variant="outline"
                onClick={() => setIsEditingPharmacy(false)}
                border="1px solid #b0b0b0"
                border-radius="4px"
                paddingBlock="4px"
              >
                Изменить
              </Button>
            </HStack>
          ) : (
            <Controller
              control={control}
              name="pharmacyId"
              render={({ field }) => (
                <Select.Root
                  collection={pharmaciesCollection}
                  required
                  size="md"
                  name={field.name}
                  value={field.value}
                  defaultOpen={!isEditingPharmacy}
                  onOpenChange={(e) => {
                    if (!e.open) {
                      setIsEditingPharmacy(true);
                    }
                  }}
                  onValueChange={({ value }) => {
                    field.onChange(value);
                  }}
                >
                  <Select.HiddenSelect />
                  <Select.Control>
                    <Select.Trigger>
                      <Select.ValueText
                        color={'#b0b0b0'}
                        placeholder="Выберите аптеку от которой исходит заявка"
                      />
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                      <Select.Indicator />
                    </Select.IndicatorGroup>
                  </Select.Control>
                  <Portal>
                    <Select.Positioner>
                      <Select.Content zIndex={1500}>
                        {pharmaciesCollection.items.map((item) => (
                          <Select.Item item={item} key={item.value}>
                            {item.label}
                            <Select.ItemIndicator />
                          </Select.Item>
                        ))}
                      </Select.Content>
                    </Select.Positioner>
                  </Portal>
                </Select.Root>
              )}
            />
          )}
        </Box>

        <Box>
          <Text mb={2}>Категория заявки</Text>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select.Root
                collection={categoryCollection}
                size="md"
                name={field.name}
                value={field.value}
                onValueChange={({ value }) => field.onChange(value)}
                onInteractOutside={() => field.onBlur()}
                required
              >
                <Select.HiddenSelect />
                <Select.Control>
                  <Select.Trigger>
                    <Select.ValueText placeholder="Выберите категорию" />
                  </Select.Trigger>
                  <Select.IndicatorGroup>
                    <Select.Indicator />
                  </Select.IndicatorGroup>
                </Select.Control>
                <Portal>
                  <Select.Positioner>
                    <Select.Content zIndex={1500}>
                      {categoryCollection.items.map((item) => (
                        <Select.Item item={item} key={item.value}>
                          {item.label}
                          <Select.ItemIndicator />
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Positioner>
                </Portal>
              </Select.Root>
            )}
          />
        </Box>

        <Box display={{ base: 'flex', md: 'block' }} justifyContent={'space-between'}>
          <Checkbox.Root colorPalette="gray" {...register('isWarranty')}>
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label fontWeight={400}>Гарантийный случай?</Checkbox.Label>
          </Checkbox.Root>
          {showRefrigeratorWarnings && (
            <HStack
              display={{ base: 'block', md: 'none' }}
              onClick={() => setCurrentView('warnings')}
              cursor="pointer"
            >
              <HStack color="blue.600">
                <Icon as={LuHelpCircle} />
                <Text fontWeight="medium">Проверьте себя</Text>
              </HStack>
            </HStack>
          )}
        </Box>

        {showRefrigeratorWarnings && (
          <SimpleGrid columns={2} gap={4} display={{ base: 'none', md: 'grid' }}>
            <Box
              bg="yellow.50"
              p={3}
              borderRadius="md"
              border="1px solid"
              borderColor="yellow.200"
              fontSize="sm"
              display={{ base: 'none', md: 'block' }}
            >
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

            <Box
              bg="red.50"
              p={3}
              borderRadius="md"
              border="1px solid"
              borderColor="red.200"
              fontSize="sm"
              display={{ base: 'none', md: 'block' }}
            >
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
          </SimpleGrid>
        )}
      </VStack>

      <VStack gap={6} align="stretch">
        <Box>
          <Text mb={2}>Тема заявки</Text>
          <Input
            placeholder="Дайте заявке краткое название: например, сломался холодильник или не работает кондиционер"
            {...register('title')}
          />
        </Box>

        <Box>
          <Text mb={2}>Приоритет</Text>
          <Controller
            control={control}
            name="priority"
            render={({ field }) => {
              const selectedItem = priorityCollection.items.find(
                (item) => item.value === field.value?.[0],
              );

              return (
                <Select.Root
                  collection={priorityCollection}
                  size="md"
                  name={field.name}
                  value={field.value}
                  onValueChange={({ value }) => field.onChange(value)}
                  onInteractOutside={() => field.onBlur()}
                >
                  <Select.HiddenSelect />
                  <Select.Control>
                    <Select.Trigger>
                      {selectedItem ? (
                        <HStack gap={2} width="100%" overflow="hidden">
                          {selectedItem.icon}
                          <Text truncate>
                            <Text as="span" fontWeight="500">
                              {selectedItem.label}:
                            </Text>
                            <Text as="span" color="gray.400" ml={1} fontWeight="normal">
                              {selectedItem.description}
                            </Text>
                          </Text>
                        </HStack>
                      ) : (
                        <Select.ValueText
                          color={'#b0b0b0'}
                          placeholder="Выберите приоритет"
                        />
                      )}
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                      <Select.Indicator />
                    </Select.IndicatorGroup>
                  </Select.Control>

                  <Portal>
                    <Select.Positioner>
                      <Select.Content zIndex={1500}>
                        {priorityCollection.items.map((item) => (
                          <Select.Item item={item} key={item.value}>
                            <HStack gap={2}>
                              {item.icon}
                              <Text>{item.label}</Text>
                            </HStack>
                            <Select.ItemIndicator />
                          </Select.Item>
                        ))}
                      </Select.Content>
                    </Select.Positioner>
                  </Portal>
                </Select.Root>
              );
            }}
          />
        </Box>

        <Box>
          <Text mb={2}>Описание проблемы</Text>
          <Textarea
            placeholder={`Кратко опишите проблему:\n
    ● что случилось?
    ● дата и время произошедшего?
    ● сколько длится проблема?
    ● насколько она влияет на вашу работу?`}
            rows={5}
            {...register('description')}
            required
          />
        </Box>

        <Box>
          <Text mb={2} display={{ base: 'none', md: 'flex' }}>
            Прикрепите файлы
          </Text>

          <HStack
            align="flex-start"
            gap={4}
            flex={0}
            display={{ base: 'none', md: 'flex' }}
          >
            <Box
              {...getRootProps()}
              w={uploadedFiles.length > 0 ? '50%' : '100%'}
              minH="100px"
              border="2px dashed"
              borderColor={isDragActive ? 'blue.400' : 'gray.300'}
              borderRadius="md"
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              textAlign="center"
              cursor="pointer"
              bg={isDragActive ? 'blue.50' : 'transparent'}
              transition="all 0.2s"
              _hover={{ borderColor: 'gray.500', bg: 'gray.50' }}
            >
              <VStack color="gray.500" gap={1}>
                <Icon as={ImageIcon} boxSize={6} />
                <Text fontSize={uploadedFiles.length > 0 ? 'xs' : 'sm'}>
                  {uploadedFiles.length > 0
                    ? 'Добавить еще'
                    : isDragActive
                      ? 'Бросайте сюда...'
                      : 'Выберите или перетащите фото или файл'}
                </Text>
              </VStack>
            </Box>

            {uploadedFiles && uploadedFiles.length > 0 && (
              <VStack align="stretch" gap={2} flex={1} w="100%">
                {uploadedFiles.map((file, index) => (
                  <HStack
                    key={index}
                    bg="#f1f1f1"
                    p={2}
                    borderRadius="md"
                    justify="space-between"
                    border="1px solid"
                    borderColor="gray.200"
                    maxHeight={'32px'}
                    maxW={'216px'}
                  >
                    <HStack gap={3} overflow="hidden">
                      <FilePreviewIcon file={file} />

                      <Box overflow="hidden">
                        <Text fontSize="12px" truncate color={'#1c1c1c'} opacity="0.5">
                          {file.name}
                        </Text>
                      </Box>
                    </HStack>

                    <Icon
                      as={LuX}
                      cursor="pointer"
                      color="gray.400"
                      boxSize={5}
                      _hover={{ color: 'red.500' }}
                      onClick={() => removeFile(index)}
                    />
                  </HStack>
                ))}
              </VStack>
            )}
          </HStack>
        </Box>

        <Box display={{ base: 'block', md: 'none' }}>
          <Button
            bg="gray.100"
            color="black"
            w="100%"
            h="50px"
            justifyContent={uploadedFiles.length > 0 ? 'flex-start' : 'center'}
            fontWeight="normal"
            onClick={() => {
              if (uploadedFiles.length > 0) {
                setCurrentView('files');
              } else {
                open();
              }
            }}
          >
            {uploadedFiles.length > 0 ? (
              <HStack gap={2} w="100%">
                <Icon as={LuFolder} color="gray.500" />
                <Text flex={1} textAlign="left">
                  Прикрепленные файлы
                </Text>
                <Badge bg="white" color="black" borderRadius="full" px={2}>
                  {uploadedFiles.length}
                </Badge>
              </HStack>
            ) : (
              <HStack gap={2}>
                <Icon as={LuPlus} />
                <Text>Прикрепить файлы</Text>
              </HStack>
            )}
          </Button>
        </Box>
      </VStack>
    </SimpleGrid>
  );
};


