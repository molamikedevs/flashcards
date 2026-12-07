import { useState } from 'react';
import { cards as initialCards } from '../data/cards';
import type { Card } from '../types';
import { useLocalStorage } from './useLocalStorage';

export type NewCard = Pick<Card, 'word' | 'meaning' | 'example'>;

export function useFlashcards() {
  const [cards, setCards] = useLocalStorage<Card[]>(
    initialCards,
    'vocabulary-cards',
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  // Derived values
  const total = cards.length;
  const knownCount = cards.filter((card) => card.known).length;
  const progressPercent = total > 0 ? (knownCount / total) * 100 : 0;
  const currentCard = cards[currentIndex];
  const isComplete = total > 0 && knownCount === total;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  const goPrevious = () => setCurrentIndex((index) => Math.max(0, index - 1));
  const goNext = () =>
    setCurrentIndex((index) => Math.min(total - 1, index + 1));

  // Mark the current card, then move on to the next one
  const markCurrent = (known: boolean) => {
    if (!currentCard) return;
    const cardId = currentCard.id;
    setCards((current) =>
      current.map((card) => (card.id === cardId ? { ...card, known } : card)),
    );
    goNext();
  };

  const startAgain = () => {
    setCards((current) => current.map((card) => ({ ...card, known: false })));
    setCurrentIndex(0);
  };

  const addCard = (newCard: NewCard) => {
    const card: Card = { ...newCard, id: crypto.randomUUID(), known: false };
    setCards((current) => [...current, card]);
    setCurrentIndex(total); // the new card's index
  };

  return {
    currentCard,
    currentIndex,
    total,
    knownCount,
    progressPercent,
    isComplete,
    isFirst,
    isLast,
    goPrevious,
    goNext,
    markCurrent,
    startAgain,
    addCard,
  };
}
