'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewTicketPage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setIsSaving(true);

    await fetch('/api/tickets', {
      method: 'POST',
      body: JSON.stringify({
        title: formData.get('title'),
        description: formData.get('description'),
        priority: formData.get('priority')
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    router.push('/tickets');
    router.refresh();
  }

  return (
    <section className="grid">
      <h1>Crear ticket</h1>
      <form className="card grid" onSubmit={handleSubmit}>
        <label>
          Título
          <input name="title" required minLength={5} maxLength={120} />
        </label>

        <label>
          Descripción
          <textarea name="description" required minLength={10} rows={4} />
        </label>

        <label>
          Prioridad
          <select name="priority" defaultValue="MEDIUM">
            <option value="LOW">Baja</option>
            <option value="MEDIUM">Media</option>
            <option value="HIGH">Alta</option>
          </select>
        </label>

        <button disabled={isSaving} type="submit">
          {isSaving ? 'Guardando...' : 'Guardar ticket'}
        </button>
      </form>
    </section>
  );
}
