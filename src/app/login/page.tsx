import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-700">
        <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-300 mb-2 text-center">
          AnnCashPulse
        </h1>
        <p className="text-slate-100 text-lg mb-8 text-center">
          Вход в аккаунт
        </p>
        <form className="space-y-5">
          <div>
            <label className="block text-slate-400 mb-2" htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-lg bg-slate-700 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Введите e-mail"
              required
            />
          </div>
          <div>
            <label className="block text-slate-400 mb-2" htmlFor="password">Пароль</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="w-full px-4 py-3 rounded-lg bg-slate-700 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Введите пароль"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3 px-4 rounded-lg shadow-lg hover:shadow-sky-500/40 transition-all duration-300 ease-in-out"
          >
            Войти
          </button>
        </form>
        <div className="mt-6 flex justify-between text-sm">
          <Link href="/register" className="text-sky-400 hover:text-sky-300 transition-colors">Регистрация</Link>
          <Link href="/reset" className="text-slate-400 hover:text-sky-400 transition-colors">Забыли пароль?</Link>
        </div>
      </div>
    </div>
  );
}
