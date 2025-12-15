import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useForm } from 'react-hook-form';
import { LuArrowLeft, LuX } from 'react-icons/lu';

import {
  CURRENT_USER_ID,
  type Ticket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  useTicketsRepository,
} from '@/entities';
import { Button, Dialog, HStack, Icon } from '@chakra-ui/react';
import { Toaster, toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

import { pharmaciesCollection } from '../../model/constants';
import { FilesView } from './FilesView';
import { MainView } from './MainView';
import { WarningsView } from './WarningsView';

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

type ModalView = 'main' | 'warnings' | 'files';

//компонент для создания заявки (модальное окно)
export const CreateTicketModal = ({ isOpen, onClose, onSuccess }: CreateTicketModalProps) => {
  // объявляем всё необходимое для работы с формой. Так как форма сложная и содержит много полей,то
  // использую useForm из react-hook-form. Это позволяет управлять состоянием формы и валидацией данных.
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

  // инциализируем форму с помощью useForm.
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

  //логика для отслеживания выбранных полей
  const selectedCategory = watch('category')?.[0];

  const showRefrigeratorWarnings = selectedCategory === 'CHILLERS';

  const selectedPharmacyId = watch('pharmacyId')?.[0];

  const currentPharmacy = pharmaciesCollection.items.find((p) => p.value === selectedPharmacyId);

  const uploadedFiles = watch('files') || [];

  // логика для обработки отправки формы, вызывается при срабатывании события onSubmit
  const onSubmit = (data: CreateTicketFormValues) => {
    const categoryKey = data.category[0];
    const priorityKey = data.priority[0];
    const pharmacyId = data.pharmacyId[0];

    const pharmacyObj = pharmaciesCollection.items.find((p) => p.value === pharmacyId);

    const generatedId = uuidv4();
    const generatedNumber = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentDate = new Date().toLocaleString('ru-RU');

    // собираем объект заявки
    const newTicket: Ticket = {
      id: generatedId,
      number: generatedNumber,
      createdAt: currentDate,
      status: TicketStatus.NEW,
      userId: CURRENT_USER_ID,

      title: data.title,
      description: data.description,

      isWarrantyCase: data.isWarranty,
      category: TicketCategory[categoryKey as keyof typeof TicketCategory],
      priority: TicketPriority[priorityKey as keyof typeof TicketPriority],

      pharmacy: {
        id: pharmacyId,
        address: pharmacyObj?.label || 'Неизвестная аптека',
      },

      reaction: { time: '00:00', status: 'running' },
      files: data.files,
    };

    //вывод в консоль и сохранение в локальное хранилище а так уведомлялка  и очиска данных
    console.log('Отправка формы (Payload):', newTicket);

    setTicketsToStorage(newTicket);

    toast.success('Заявка создана', {
      description: `Номер заявки: ${newTicket.number}`,
    });

    onSuccess();
    setTimeout(() => onClose(), 700);

    reset();
  };

  // для драг энд дропа используем тоже хук useDropzone. Передаем ей функцию котрая вызывается при срабатывании события
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const currentFiles = uploadedFiles || [];
      setValue('files', [...currentFiles, ...acceptedFiles]);
    },
    [uploadedFiles, setValue],
  );

  //инциализируем драг энд дроп
  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
  });

  //стандарное удаление файла
  const removeFile = (indexToRemove: number) => {
    const newFiles = uploadedFiles.filter((_, index) => index !== indexToRemove);
    setValue('files', newFiles);
  };

  // возращает компоненты формы в виде экранов в зависимоти от рендера 
  return (
    <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content
          
          overflowY="auto"
          p={0}
          w={{ base: '100vw', md: '100%' }}
          maxW={{ base: '100vw', md: '1000px' }}
          h={{ base: '100vh', md: 'auto' }}
          maxH={{ base: '100vh', md: '85vh' }}
          m={{ base: 0, md: 4 }}
          borderRadius={{ base: '0', md: '12px' }}
        >
          <Dialog.CloseTrigger display={{ base: 'none', md: 'flex' }}>
            <Icon as={LuX} cursor="pointer" onClick={handleBack} boxSize={6} />
          </Dialog.CloseTrigger>
          <Toaster />
          <form id="create-ticket-form" onSubmit={handleSubmit(onSubmit)}>
            <Dialog.Header borderBottom="1px solid" borderColor="gray.100">
              <HStack justify="space-between">
                <HStack gap={3}>
                  <Icon
                    as={LuArrowLeft}
                    cursor="pointer"
                    onClick={handleBack}
                    display={{ base: 'block', md: 'none' }}
                    boxSize={6}
                  />

                  <Dialog.Title fontSize="lg" fontWeight="">
                    {currentView === 'main' && 'Создание заявки'}
                    {currentView === 'warnings' && 'Проверьте себя'}
                    {currentView === 'files' && 'Прикрепленные файлы'}
                  </Dialog.Title>
                </HStack>

               
              </HStack>
            </Dialog.Header>
            <input {...getInputProps()}  />
            <Dialog.Body p={{ base: 4, md: 6 }}>
              {currentView === 'main' && (
                <MainView
                  control={control}
                  register={register}
                  isEditingPharmacy={isEditingPharmacy}
                  setIsEditingPharmacy={setIsEditingPharmacy}
                  showRefrigeratorWarnings={showRefrigeratorWarnings}
                  currentPharmacy={currentPharmacy}
                  setCurrentView={setCurrentView}
                  uploadedFiles={uploadedFiles}
                  getRootProps={getRootProps}
                  isDragActive={isDragActive}
                  removeFile={removeFile}
                  open={open}
                />
              )}
              {currentView === 'warnings' && <WarningsView />}
              {currentView === 'files' && (
                <FilesView uploadedFiles={uploadedFiles} removeFile={removeFile} open={open} />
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
