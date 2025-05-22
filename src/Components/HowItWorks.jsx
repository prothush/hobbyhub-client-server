import React from 'react';
import { FaCalendarCheck, FaSearch, FaUsers } from 'react-icons/fa';

const HowItWorks = () => {
    return (
        <section className="py-14 bg-base-100 mt-10">
            <div className="w-11/12 mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-10">How It Works</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                    <div className="card bg-base-200 shadow-md p-6 hover:shadow-xl transition">
                        <div className="flex items-center space-x-4 mb-4">
                            <FaSearch className="text-3xl text-primary" />
                            <h3 className="text-xl font-semibold">Discover Local Groups</h3>
                        </div>
                        <p>
                            Browse hobby groups near you. Filter by interest, category, or location to find your perfect match.
                        </p>
                    </div>

                    <div className="card bg-base-200 shadow-md p-6 hover:shadow-xl transition">
                        <div className="flex items-center space-x-4 mb-4">
                            <FaUsers className="text-3xl text-primary" />
                            <h3 className="text-xl font-semibold">Join or Create Groups</h3>
                        </div>
                        <p>
                            Join existing groups or create your own! Set group details, max members, and meeting spots.
                        </p>
                    </div>

                    <div className="card bg-base-200 shadow-md p-6 hover:shadow-xl transition">
                        <div className="flex items-center space-x-4 mb-4">
                            <FaCalendarCheck className="text-3xl text-primary" />
                            <h3 className="text-xl font-semibold">Attend & Share</h3>
                        </div>
                        <p>
                            Participate in meetups, collaborate on projects, and connect with people who share your passion.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;