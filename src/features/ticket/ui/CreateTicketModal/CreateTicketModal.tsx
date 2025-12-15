import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Controller, useForm } from 'react-hook-form';
import { LuArrowLeft, LuFolder, LuPlus, LuX } from 'react-icons/lu';

import {
  type CreateTicketPayload,
  CURRENT_USER_ID,
  type Ticket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  useTicketsRepository,
} from '@/entities';
import {
  ImageIcon,
  LuHelpCircle,
  PriorityCritical,
  PriorityHigh,
  PriorityLow,
  PriorityMedium,
} from '@/shared';
import {
  Badge,
  Box,
  Button,
  Checkbox,
  Dialog,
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
  createListCollection,
} from '@chakra-ui/react';
import { Toaster, toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

import { FilePreviewIcon } from './FilePreviewIcon';

const categoryCollection = createListCollection({
  items: Object.entries(TicketCategory).map(([key, value]) => ({
    label: value,
    value: key,
  })),
});

// 1. Словарик с описаниями для каждого приоритета
const PRIORITY_META: Record<string, { description: string; icon: React.ReactNode }> = {
  LOW: {
    description: 'не требует срочного вмешательства',
    icon: <PriorityLow />,
  },
  MEDIUM: {
    description: 'влияет на эффективность, но не стопорит',
    icon: <PriorityMedium />,
  },
  HIGH: {
    description: 'риск потери товара или простоя',
    icon: <PriorityHigh />,
  },
  CRITICAL: {
    description: 'бизнес остановлен, нужна реакция',
    icon: <PriorityCritical />,
  },
};
const priorityCollection = createListCollection({
  items: Object.entries(TicketPriority).map(([key, value]) => ({
    label: value,
    value: key,
    ...PRIORITY_META[key],
  })),
});

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface CreateTicketFormValues {
  pharmacyId: string[];
  title: string;
  category: string[];
  priority: string[];
  description: string;
  isWarranty: boolean;
  files: File[];
}
const pharmaciesCollection = createListCollection({
  items: [
    { label: 'Геленджик, Островского 7', value: '065' },
    { label: 'Кореновск, Красная 108', value: '150' },
    { label: 'Тимашевск, Интернациональная 3Б', value: '045' },
    { label: 'РнД, Сельмаш 92', value: '164' },
  ],
});
// Типы экранов
type ModalView = 'main' | 'warnings' | 'files';

export const CreateTicketModal = ({ isOpen, onClose, onSuccess }: CreateTicketModalProps) => {
  const { setTicketsToStorage } = useTicketsRepository();
  const [isEditingPharmacy, setIsEditingPharmacy] = useState(true);

  const [currentView, setCurrentView] = useState<ModalView>('main');
  const handleBack = () => {
    if (currentView === 'main') {
      onClose();
    } else {
      setCurrentView('main');
    }
  };

  const { register, watch, handleSubmit, control, setValue, reset } =
    useForm<CreateTicketFormValues>({
      defaultValues: {
        isWarranty: false,
        priority: [''],
        category: [''],
        pharmacyId: [''],
        files: [],
      },
    });

  // Следим за полем. Важно: Select возвращает массив, берем первый элемент
  const selectedCategory = watch('category')?.[0];
  console.log('selectedCategory', selectedCategory);
  // Т.к. value у нас теперь ключи Enum (напр. 'CHILLERS'), проверяем по ключу
  const showRefrigeratorWarnings = selectedCategory === 'CHILLERS';

  // Следим за ID выбранной аптеки, чтобы показывать её название в "красивом блоке"
  const selectedPharmacyId = watch('pharmacyId')?.[0];
  console.log('selectedPharmacyId', selectedPharmacyId);

  // Ищем объект аптеки в коллекции, чтобы достать название (label)
  const currentPharmacy = pharmaciesCollection.items.find((p) => p.value === selectedPharmacyId);

  const onSubmit = (data: CreateTicketFormValues) => {
    // 1. Достаем значения из массивов 
    const categoryKey = data.category[0];
    const priorityKey = data.priority[0];
    const pharmacyId = data.pharmacyId[0];

    // 2. Находим объект аптеки (чтобы получить имя)
    const pharmacyObj = pharmaciesCollection.items.find((p) => p.value === pharmacyId);

    // 3. Генерируем "системные" данные (имитация бэкенда)
    const generatedId = uuidv4(); // Генерирует уникальный ID
    const generatedNumber = `REQ-${Math.floor(1000 + Math.random() * 9000)}`; // Случайный номер "REQ-4521"
    const currentDate = new Date().toLocaleString('ru-RU'); // "20.07.2025, 12:35:45"

    // 4. Инициализируем объект заявки
    const newTicket: Ticket  = {
      id: generatedId,
      number: generatedNumber,
      createdAt: currentDate,
      status: TicketStatus.NEW, // Статус всегда "Новая" при создании
      userId: CURRENT_USER_ID, // ID текущего пользователя

      title: data.title,
      description: data.description, // Добавляем описание (которого не было в TicketBase, но оно нужно)

      isWarrantyCase: data.isWarranty,
      category: TicketCategory[categoryKey as keyof typeof TicketCategory],
      priority: TicketPriority[priorityKey as keyof typeof TicketPriority],

      pharmacy: {
        id: pharmacyId,
        address: pharmacyObj?.label || 'Неизвестная аптека',
      },

      // Инициализируем метрики
      reaction: { time: '00:00', status: 'running' },

      // Файлы мы пока не можем сохранить в localStorage (это требует FileReader),
      // но в реальном проекте тут была бы отправка FormData
      files: data.files
    };

    // 5. Сохраняем и даем обратную связь
    console.log('Отправка формы (Payload):', newTicket);

    setTicketsToStorage(newTicket);

    toast.success('Заявка создана', {
      description: `Номер заявки: ${newTicket.number}`,
    });

    onSuccess();
    setTimeout(() => onClose(), 700);

    reset();
  };
  // Следим за файлами, чтобы отрисовывать список
  const uploadedFiles = watch('files');

  // === ЛОГИКА DROPZONE ===
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      // Берем текущие файлы и добавляем к ним новые
      const currentFiles = uploadedFiles || [];
      setValue('files', [...currentFiles, ...acceptedFiles]);
    },
    [uploadedFiles, setValue],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
   
  });

  // Функция удаления файла из списка
  const removeFile = (indexToRemove: number) => {
    const newFiles = uploadedFiles.filter((_, index) => index !== indexToRemove);
    setValue('files', newFiles);
  };

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(e) => !e.open && onClose()}
      size={{ base: 'full', md: 'xl' }}
    >
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content maxH="85vh" overflowY="auto" p={0}>
          <Toaster />
          <form id="create-ticket-form" onSubmit={handleSubmit(onSubmit)}>
            <Dialog.Header borderBottom="1px solid" borderColor="gray.100">
              <HStack justify="space-between">
                <HStack gap={3}>
                  {/* На мобильном всегда стрелка, которая делает handleBack */}
                  <Icon
                    as={LuArrowLeft}
                    cursor="pointer"
                    onClick={handleBack}
                    display={{ base: 'block', md: 'none' }}
                    boxSize={6}
                  />

                  <Dialog.Title fontSize="lg" fontWeight="bold">
                    {currentView === 'main' && 'Создание заявки'}
                    {currentView === 'warnings' && 'Проверьте себя'}
                    {currentView === 'files' && 'Прикрепленные файлы'}
                  </Dialog.Title>
                </HStack>

                {/* На десктопе стандартный крестик, виден только на 'main' */}
                <Dialog.CloseTrigger display={{ base: 'none', md: 'flex' }} />
              </HStack>
            </Dialog.Header>
    <input {...getInputProps()} />
            <Dialog.Body p={{ base: 4, md: 6 }}>
              {currentView === 'main' && (
                <SimpleGrid columns={{ base: 1, lg: 2 }} gap={8}>
                  {/* ЛЕВАЯ КОЛОНКА */}
                  <VStack gap={6} align="stretch">
                    {/* === БЛОК АПТЕКИ === */}
                    <Box>
                      <Text mb={2} fontWeight="400">
                        Аптека
                      </Text>

                      {/* УСЛОВНЫЙ РЕНДЕРИНГ */}
                      {isEditingPharmacy ? (
                        /* ВАРИАНТ 1: ПРОСМОТР (Красивая плашка) */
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
                              {currentPharmacy?.label ||
                                'Выберите аптеку от которой исходит заявка'}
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
                        /* ВАРИАНТ 2: РЕДАКТИРОВАНИЕ (Селект) */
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
                    {/* --- СЕЛЕКТ КАТЕГОРИИ --- */}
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
                                  {' '}
                                  {/* zIndex важен в модалках */}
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

                    {/* БЛОК ПРЕДУПРЕЖДЕНИЙ */}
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
                              температура в камере выше допустимой нормы (+2…+8 °C) и не
                              восстанавливается;
                            </Text>
                            <Text as="li">
                              оборудование издаёт необычные шумы (гул, стук, вибрация);
                            </Text>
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
                              требуется только разморозка (согласно регламенту её выполняет персонал
                              аптеки).
                            </Text>
                          </VStack>
                        </Box>
                      </SimpleGrid>
                    )}
                  </VStack>

                  {/* ПРАВАЯ КОЛОНКА */}
                  <VStack gap={6} align="stretch">
                    <Box>
                      <Text mb={2}>Тема заявки</Text>
                      <Input
                        placeholder="Дайте заявке краткое название: например, сломался холодильник или не работает кондиционер"
                        {...register('title')}
                      />
                    </Box>

                    {/* --- СЕЛЕКТ ПРИОРИТЕТА --- */}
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
                                      {/* Иконка */}
                                      {selectedItem.icon}

                                      {/* Текст с обрезанием (truncate), чтобы не вылезал */}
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

                      {/* Обертка HStack позволяет поставить зону загрузки и список РЯДОМ */}
                      <HStack
                        align="flex-start"
                        gap={4}
                        flex={0}
                        display={{ base: 'none', md: 'flex' }}
                      >
                        {/* === 1. ЗОНА ЗАГРУЗКИ (DROPZONE) === */}
                        <Box
                          {...getRootProps()}
                          w={uploadedFiles.length > 0 ? '50%' : '100%'}
                          minH="100px"
                          border="2px dashed"
                          borderColor={isDragActive ? 'blue.400' : 'gray.300'}
                          borderRadius="md"
                          // Центрирование контента внутри зоны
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

                        {/* === 2. СПИСОК ФАЙЛОВ (Появляется справа, если файлы есть) === */}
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
                                {/* Левая часть: Иконка + Имя */}
                                <HStack gap={3} overflow="hidden">
                                  {/* НАШ НОВЫЙ КОМПОНЕНТ ПРЕВЬЮ */}
                                  <FilePreviewIcon file={file} />

                                  <Box overflow="hidden">
                                    <Text fontSize="12px" truncate color={'#1c1c1c'} opacity="0.5">
                                      {file.name}
                                    </Text>
                                  </Box>
                                </HStack>

                                {/* Правая часть: Кнопка удаления */}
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
                        // ГЛАВНАЯ ЛОГИКА:
                        onClick={() => {
                          if (uploadedFiles.length > 0) {
                            setCurrentView('files');
                          } else {
                            open(); // Если пусто -> сразу открываем выбор файлов
                          }
                        }}
                      >
                        {uploadedFiles.length > 0 ? (
                          // ВАРИАНТ 2: Файлы есть (Иконка папки + текст + бейджик)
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
                          // ВАРИАНТ 1: Пусто (+ Прикрепить файлы)
                          <HStack gap={2}>
                            <Icon as={LuPlus} />
                            <Text>Прикрепить файлы</Text>
                          </HStack>
                        )}
                      </Button>
                    </Box>
                  </VStack>
                </SimpleGrid>
              )}
              {/* ЭКРАН ПРЕДУПРЕЖДЕНИЙ (Только мобильный контент) */}
              {currentView === 'warnings' && (
                <VStack gap={4} align="stretch">
                  {/* Сюда переносим код желтого и красного блоков */}
                  <Box bg="yellow.50" p={4} borderRadius="md">
                    <HStack mb={2}>
                      <Span>⚠</Span>
                      <Text>Заявка нужна, если:</Text>
                    </HStack>
                    <VStack align="start" gap={1} pl={4} as="ul" listStyleType="disc">
                      <Text as="li">
                        температура в камере выше допустимой нормы (+2…+8 °C) и не
                        восстанавливается;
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
                        требуется только разморозка (согласно регламенту её выполняет персонал
                        аптеки).
                      </Text>
                    </VStack>
                  </Box>
                </VStack>
              )}

              {/* ЭКРАН ФАЙЛОВ */}
              {currentView === 'files' && (
                <VStack minH="100%" justify="space-between" align="stretch" display={'flex'} flexDirection={'column'}>
                  {/* --- СПИСОК ФАЙЛОВ --- */}
                  <VStack gap={2} w="100%"   align="stretch" overflowY="auto" flex={1}>
                    {uploadedFiles.map((file, index) => (
                      <HStack
                        key={index}
                        bg="#f1f1f1"
                        h="60px" // Высота блока
                        w="100%" // Ширина на всю (вместо 360px лучше 100% для адаптива)
                        px="10px"
                        borderRadius="4px"
                        justify="space-between"
                        align="center"
                      >
                        {/* Левая часть: Большая иконка + Имя */}
                        <HStack gap={3} overflow="hidden" flex={1}>
                          {/* Передаем size="lg" для больших иконок */}
                          <FilePreviewIcon file={file} size="lg" />

                          <Box overflow="hidden" flex={1}>
                            <Text
                              fontSize="12px"
                              truncate
                              color="#1c1c1c"
                              opacity={0.5}
                              textAlign="left" // Важно для выравнивания
                            >
                              {file.name}
                            </Text>
                          </Box>
                        </HStack>

                        {/* Правая часть: Крестик */}
                        <Icon
                          as={LuX}
                          cursor="pointer"
                          color="gray.400"
                          boxSize={5}
                          onClick={() => removeFile(index)}
                        />
                      </HStack>
                    ))}
                  </VStack>

                  {/* --- НИЖНЯЯ КНОПКА (Черная) --- */}
                  <Box pt={4} w="100%" >
                    <Button
                      w="90%"
                      h="50px"
                      bg="#1c1c1c"
                      color="white"
                      fontWeight="400"
                      fontSize="16px"
                      _hover={{ bg: 'gray.700' }}
                      _active={{ bg: 'gray.800' }}
                      onClick={open} 
                      position={'absolute'} bottom={'5%'} left={'50%'}
                      transform={'translate(-50%,50%)'}
                    >
                      <HStack gap={2}>
                        <Icon as={LuPlus} />
                        <Text>Прикрепить файлы</Text>
                      </HStack>
                    </Button>
                  </Box>
                </VStack>
              )}
            </Dialog.Body>

            {currentView === 'main' && (
              <Dialog.Footer justifyContent={{ base: 'center', md: 'flex-start' }}>
                <Button
                  type="submit"
                  bg="#1c1c1c"
                  color="white"
                  fontWeight="400"
                  _hover={{ bg: 'gray.600' }}
                  flex={{ base: '1', md: 'unset' }}
                  base={{
                    width: '100%',
                    height: '50px',
                  }}
                >
                  Создать заявку
                </Button>
                <Button
                  variant="outline"
                  onClick={onClose}
                  fontWeight="400"
                  display={{ base: 'none', md: 'block' }}
                >
                  Отмена
                </Button>
              </Dialog.Footer>
            )}
          </form>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
};
