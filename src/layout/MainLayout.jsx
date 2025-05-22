import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import Loading from '../Components/Loading';

const MainLayout = () => {
    const {state}= useNavigation()
    


    return (
        <div>
            <header className='w-11/12 mx-auto'>
                <nav>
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