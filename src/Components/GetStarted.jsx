import React from 'react';
import { Link } from 'react-router';

const GetStarted = () => {
    return (
        <section className="py-16 bg-primary text-primary-content mt-10">
            <div className="w-11/12 mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Start Your Own Hobby Group?
                </h2>
                <p className="text-lg mb-8">
                    Connect with like-minded people, organize meetups, and grow a passionate community around your interests. It all starts with one click.
                </p>
                <Link to="/creategroup" className="btn btn-secondary text-lg">
                    Create a Group
                </Link>
            </div>
        </section>
    );
};

export default GetStarted;