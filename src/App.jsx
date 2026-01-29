import { BrowserRouter as Router, Routes, Route, Link } from 'react-router';  // ← key change here
import Header from './components/Header';
import Hero from './components/Hero';
import { FaHeadphones, FaMoneyBill, FaUsers } from 'react-icons/fa';
import { GiGraduateCap } from 'react-icons/gi';
import Program from './pages/Program';
import Contact from './pages/Contact';
import Admission from './pages/Admission';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-white-900">
        {/* Header shown on every page */}
        <Header />

        <Routes>
          {/* Home page (/) */}
          <Route
            path="/"
            element={
              <>
                <Hero />

                <div className="max-w-5xl mx-auto px-4 py-6">
                  <h3 className="text-slate-900 dark:text-white tracking-tight text-xl font-bold leading-tight pb-2">
                    Quick Access
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    <Link
                      to="/admission"
                      className="flex flex-col gap-2 rounded-xl bg-white dark:bg-gray-800 p-5 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
                    >
                      <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        <GiGraduateCap size={36} />
                      </div>
                      <h2 className="text-slate-900 dark:text-white text-sm font-bold leading-tight">
                        Admission
                      </h2>
                    </Link>

                    <Link
                      to="/program"
                      className="flex flex-col gap-2 rounded-xl bg-white dark:bg-gray-800 p-5 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
                    >
                      <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        <FaMoneyBill size={36} />
                      </div>
                      <h2 className="text-slate-900 dark:text-white text-sm font-bold leading-tight">
                        Our Program
                      </h2>
                    </Link>

                    <Link
                      to="/program"  // Consider changing this to a real /student-life route later
                      className="flex flex-col gap-2 rounded-xl bg-white dark:bg-gray-800 p-5 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
                    >
                      <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        <FaUsers size={36} />
                      </div>
                      <h2 className="text-slate-900 dark:text-white text-sm font-bold leading-tight">
                        Student Life
                      </h2>
                    </Link>

                    <Link
                      to="/contact"
                      className="flex flex-col gap-2 rounded-xl bg-white dark:bg-gray-800 p-5 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
                    >
                      <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        <FaHeadphones size={36} />
                      </div>
                      <h2 className="text-slate-900 dark:text-white text-sm font-bold leading-tight">
                        Contact Us
                      </h2>
                    </Link>
                  </div>
                </div>
              </>
            }
          />

          <Route path="/admission" element={<Admission />} />
          <Route path="/program" element={<Program />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;