"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (fields = form) => {
    const newErrors: { [key: string]: string } = {};

    if (!/^[A-Za-z]+$/.test(fields.name)) {
        
      newErrors.name = 'Только латинские буквы';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      newErrors.email = 'Некорректный email';
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(fields.password)) {
      newErrors.password =
        'Пароль: 8+ символов, заглавная, строчная, цифра, спецсимвол';
    }

    if (fields.password !== fields.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedForm = { ...form, [e.target.id]: e.target.value };
    setForm(updatedForm);
    validate(updatedForm); 
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate(form)) {
      alert('Регистрация успешна!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-700">
        <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-300 mb-2 text-center">
          AnnCashPulse
        </h1>
        <p className="text-slate-100 text-lg mb-8 text-center">
          Регистрация аккаунта
        </p>
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label className="block text-slate-400 mb-2" htmlFor="name">Имя</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              className="w-full px-4 py-3 rounded-lg bg-slate-700 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Введите имя"
              value={form.name}
              onChange={handleChange}
              required
            />
            {errors.name && <p className="text-rose-500 mt-1 text-sm">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-slate-400 mb-2" htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-lg bg-slate-700 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Введите e-mail"
              value={form.email}
              onChange={handleChange}
              required
            />
            {errors.email && <p className="text-rose-500 mt-1 text-sm">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-slate-400 mb-2" htmlFor="password">Пароль</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              className="w-full px-4 py-3 rounded-lg bg-slate-700 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Введите пароль"
              value={form.password}
              onChange={handleChange}
              required
            />
            {errors.password && <p className="text-rose-500 mt-1 text-sm">{errors.password}</p>}
          </div>
          <div>
            <label className="block text-slate-400 mb-2" htmlFor="confirmPassword">Подтвердите пароль</label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              className="w-full px-4 py-3 rounded-lg bg-slate-700 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Повторите пароль"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            {errors.confirmPassword && <p className="text-rose-500 mt-1 text-sm">{errors.confirmPassword}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3 px-4 rounded-lg shadow-lg hover:shadow-sky-500/40 transition-all duration-300 ease-in-out"
          >
            Зарегистрироваться
          </button>
        </form>
        <div className="mt-6 flex justify-between text-sm">
          <Link href="/login" className="text-sky-400 hover:text-sky-300 transition-colors">Войти</Link>
          <Link href="/reset" className="text-slate-400 hover:text-sky-400 transition-colors">Забыли пароль?</Link>
        </div>
      </div>
    </div>
  );
}
