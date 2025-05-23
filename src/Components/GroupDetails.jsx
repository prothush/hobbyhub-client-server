import React from 'react';
import { useLoaderData } from 'react-router';

const GroupDetails = () => {

    const group = useLoaderData()
    const today = new Date().toISOString().slice(0, 10)



    return (
        <div className="p-6 max-w-3xl mx-auto">
            <img src={group.photourl} alt="Group" className="w-full h-64 object-cover rounded-lg mb-4" />
            <h1 className="text-4xl font-bold">{group.groupname}</h1>
            <p className="text-gray-600">{group.category}</p>
            <p className="mt-4">{group.description}</p>
            <p><strong>Location:</strong> {group.location}</p>
            <p><strong>Max Members:</strong> {group.maxnumber}</p>
            <p><strong>Start Date:</strong> {group.date}</p>
            <p><strong>Created by:</strong> {group.name} ({group.email})</p>
            {
                group.date < today ? <div role="alert" className="alert alert-warning">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>Warning: Group is no longer active!</span>
                </div> :
                    <button className="btn btn-success mt-6">Join Group</button>
            }

        </div>
    );
};

export default GroupDetails;