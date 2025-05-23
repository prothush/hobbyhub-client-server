import React, { use } from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import Loading from '../Components/Loading';
import { AuthContext } from '../Contexts/AuthProvider';

const MainLayout = () => {
    const {theme}= use(AuthContext)
    console.log(theme)
    const {state}= useNavigation()
    const location = useLocation()
    


    return (
        <div>
            <header className="pb-10" data-theme={`${location.pathname ==="/" ? theme: "light"}`}>
                <nav className='w-11/12 mx-auto'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main>
                {state === "loading" ? <Loading></Loading> : <Outlet></Outlet>}
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default MainLayout;