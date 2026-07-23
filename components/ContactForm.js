'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const initialState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Simulation d'envoi (à remplacer par une vraie API)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Nom & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Nom complet *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Votre nom"
            className="form-input"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="votre@email.com"
            className="form-input"
          />
        </div>
      </div>

      {/* Téléphone & Sujet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Téléphone
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="0X XX XX XX XX"
            className="form-input"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Sujet *
          </label>
          <select
            name="subject"
            value={form.subject}
            onChange={handleChange}
            required
            className="form-input"
          >
            <option value="">Choisir un sujet...</option>
            <option value="livres">Disponibilité d&apos;un livre</option>
            <option value="scolaire">Articles scolaires</option>
            <option value="services">Services d&apos;impression</option>
            <option value="commande">Passer une commande</option>
            <option value="autre">Autre demande</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Message *
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Décrivez votre demande..."
          className="form-input resize-none"
        />
      </div>

      {/* Retour statut */}
      {status === 'success' && (
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3">
          <CheckCircle size={20} />
          <span className="font-semibold">Message envoyé ! Nous vous répondrons très vite.</span>
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3">
          <AlertCircle size={20} />
          <span className="font-semibold">Une erreur s&apos;est produite. Veuillez réessayer.</span>
        </div>
      )}

      {/* Bouton envoi */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send size={18} />
            Envoyer le message
          </>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center">
        Ou contactez-nous directement au{' '}
        <a href="tel:0556809347" className="text-blue-600 font-semibold hover:underline">
          05.56.80.93.47
        </a>
      </p>
    </form>
  );
}
