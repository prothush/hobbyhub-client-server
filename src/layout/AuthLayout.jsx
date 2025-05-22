import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet} from 'react-router';
import Footer from '../Components/Footer';
import Loading from '../Components/Loading';

const AuthLayout = () => {

    return (
        <div>
            <header className='w-11/12 mx-auto'>
                <nav>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default AuthLayout;