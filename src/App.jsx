import React from 'react'
import { BrowserRouter as Router,Route, Switch,Link } from 'react-router-dom/cjs/react-router-dom.min'
import Header from './components/Header'
import Hero from './components/Hero'
import { FaBars, FaHeadphones, FaMoneyBill, FaSchool, FaUsers,} from "react-icons/fa";
import { GiGraduateCap } from "react-icons/gi";
import Footer from './components/Footer';
import Program from "./pages/Program";
import Contact from './pages/Contact';
import Admission from './pages/Admission';

function App() {
  return (
   
    <Router>
      <Switch>
        <Route exact path="/">
          <>
            <Header/>
            <Hero/>
          </>
        </Route>
      </Switch>
    
    <Route exact path="/">
    <div>
      <h3 class="text-slate-900 dark:text-black tracking-light text-xl font-bold leading-tight px-4 text-left pb-2 pt-2">Quick Access</h3>
      <div class="grid grid-cols-2 gap-3 p-4 pt-2">
        <Link
          to="/admission"
          className="flex flex-col gap-2 rounded-xl bg-white p-4 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <GiGraduateCap size={36} />
          </div>
          <h2 className="text-slate-900 text-sm font-bold leading-tight">
            Admission
          </h2>
        </Link>

        <Link 
        to="/program"
        class="flex flex-col gap-2 rounded-xl  dark:border-slate-700 bg-white dark:bg-white p-4 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div class="p-3 rounded-full bg-primary/10 text-primary">
          <FaMoneyBill size={36}/>
          </div>
          <h2 class="text-slate-900 dark:text-black text-sm font-bold leading-tight">Our Program</h2>
        </Link>
        <Link 
        to="/program"
        class="flex flex-col gap-2 rounded-xl  dark:border-slate-700 bg-white dark:bg-white p-4 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div class="p-3 rounded-full bg-primary/10 text-primary">
          <FaUsers size={36}/>
          </div>
          <h2 class="text-slate-900 dark:text-black text-sm font-bold leading-tight">Student Life</h2>
        </Link>
        <Link 
        to="/contact"
        class="flex flex-col gap-2 rounded-xl  dark:border-slate-700 bg-white dark:bg-white p-4 items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div class="p-3 rounded-full bg-primary/10 text-primary">
          <FaHeadphones size={36}/>
          </div>
          <h2 class="text-slate-900 dark:text-black text-sm font-bold leading-tight">Contact Us</h2>
        </Link>
      </div>
    </div>
    </Route>
   
      <Switch>
        <Route path="/admission">
          <Admission/>
        </Route>
        <Route path="/program" >
          <Program/>
          
        </Route>
        <Route path="/contact">
          <Contact/>
        </Route>
      </Switch>

    </Router>

  
  )
}

export default App
