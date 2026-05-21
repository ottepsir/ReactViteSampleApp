import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import Products from './Products.tsx';

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="max-w-2xl w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-10 mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        My React App
      </h1>
      <p className="text-center text-slate-300 mb-8">
        Vite + React + TypeScript + Tailwind CSS
      </p>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-colors rounded-lg font-medium shadow-lg"
        >
          Clicked {count} {count === 1 ? 'time' : 'times'}
        </button>

        <p className="text-sm text-slate-400 mt-4 text-center">
          Edit <code className="bg-slate-700/50 px-2 py-1 rounded text-cyan-300">src/App.tsx</code> and save to test HMR.
        </p>
      </div>
    </div>
  );
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
    isActive
      ? 'bg-blue-600 text-white'
      : 'text-slate-300 hover:text-white hover:bg-white/10'
  }`;

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col">
      <nav className="w-full border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-3 flex gap-2">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/products" className={navLinkClass}>Products</NavLink>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </main>

      <footer className="py-4 text-center text-sm text-slate-500">
        Built with Vite 5 &middot; React 18 &middot; TypeScript &middot; Tailwind CSS 3
      </footer>
    </div>
  );
}

export default App;
