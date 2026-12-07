type Card = {
  id: string;
  word: string;
  meaning: string;
  example: string;
  known: boolean;
};

type NewCard = Pick<Card, 'word' | 'meaning' | 'example'>;

type AddCardFormProps = {
  onAddCard: (card: NewCard) => void;
  onCancel: () => void;
};

type FlashcardProps = {
  card: Card;
  onMarkKnown: () => void;
  onNotYet: () => void;
};

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
};

type ProgressPanelProps = {
  currentIndex: number;
  total: number;
  isComplete: boolean;
  progressPercent: number;
  knowCount: number;
};

type CardNavigationProps = {
  isFirst: boolean;
  isLast: boolean;
  onNext: () => void;
  onPrevious: () => void;
};

type FieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
};
