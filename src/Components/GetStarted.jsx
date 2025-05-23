import React from 'react';
import { Link } from 'react-router';
import { Typewriter } from 'react-simple-typewriter';

const GetStarted = () => {
    return (
        <section className="py-16 bg-primary text-primary-content mt-10">
            <div className="w-11/12 mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Start Your Own Hobby Group?
                </h2>
                <p className="text-lg mb-8">
                    <Typewriter cursor={true} loop={0} deleteSpeed={40} typeSpeed={40} words={[
                        "Connect with people who share your interests",
                        "Organize meetups—in person or online",
                        "Share ideas, tips, and experiences",
                        "Build lasting friendships and networks",
                        "Grow a vibrant community around your favorite hobby"]} />
                </p>
                <Link to="/creategroup" className="btn btn-neutral text-lg">
                    Create a Group
                </Link>
            </div>
        </section>
    );
};

export default GetStarted;