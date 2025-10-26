import { Route, Routes } from 'react-router-dom';

import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import Recompensas from '../pages/Recompensas';
import Ranking from '../pages/Ranking';
import LogIn from '../pages/LogIn';
import SignUp from '../pages/SignUp';

const Routers = () => {
    return (
        <Routes>
            <Route path = '/' element = {<Home />} />
            <Route path = '/dashboard' element = {<Dashboard />} />
            <Route path = '/recompensas' element = {<Recompensas />} />
            <Route path = '/ranking' element = {<Ranking />} />
            <Route path = '/login' element = {<LogIn />} />
            <Route path = '/signup' element = {<SignUp />} />
        </Routes>
    )
}

export default Routers;