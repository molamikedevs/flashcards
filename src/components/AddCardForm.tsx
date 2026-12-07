import { useState, type FormEvent } from 'react';
import type { NewCard } from '../hooks/useFlashcards';

type AddCardFormProps = {
  onAddCard: (card: NewCard) => void;
  onCancel: () => void;
};

type FieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
};

function Field({
  id,
  label,
  value,
  placeholder,
  onChange,
  autoFocus,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

export function AddCardForm({ onAddCard, onCancel }: AddCardFormProps) {
  const [word, setWord] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newCard = {
      word: word.trim(),
      meaning: meaning.trim(),
      example: example.trim(),
    };

    if (!newCard.word || !newCard.meaning || !newCard.example) {
      setError('Please fill in the word, meaning and example.');
      return;
    }

    onAddCard(newCard);
  };

  return (
    <section className="w-full rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
      <h2 className="mb-5 text-lg font-semibold text-slate-900">
        Add a new word
      </h2>
      {/* noValidate: our own message shows instead of the browser popup */}
      <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Field
          id="card-word"
          label="Word"
          value={word}
          placeholder="e.g. improve"
          onChange={setWord}
          autoFocus
        />
        <Field
          id="card-meaning"
          label="Meaning"
          value={meaning}
          placeholder="e.g. to make something better"
          onChange={setMeaning}
        />
        <Field
          id="card-example"
          label="Example"
          value={example}
          placeholder="e.g. My English improves every week."
          onChange={setExample}
        />

        {error && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            Add card
          </button>
        </div>
      </form>
    </section>
  );
}
