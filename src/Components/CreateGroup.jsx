import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthProvider';
import Swal from 'sweetalert2';

const CreateGroup = () => {

    const { user, loading } = use(AuthContext)


    

    const handleGroupCreate = (e) => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form)
        const createdGroup = Object.fromEntries(formData.entries())

        fetch("http://localhost:3000/groups", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(createdGroup)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    Swal.fire({
                        title: "Group Created Successfully",
                        icon: "success",
                        draggable: true
                    });
                    form.reset()
                }
            })
    }

    if (loading) {
        return <span>Loading...</span>
    }



    return (

        <div>
            <div className="max-w-3xl mx-auto p-6 mt-10 bg-base-100 shadow-md rounded-lg">
                <h2 className="text-3xl font-bold text-center mb-8">Create a New Hobby Group</h2>

                <form className="space-y-6" onSubmit={handleGroupCreate}>

                    <div>
                        <label className="label font-semibold">Group Name</label>
                        <input type="text" name="groupname" placeholder="Enter group name" className="input input-bordered w-full" />
                    </div>

                    <div>
                        <label className="label font-semibold">Hobby Category</label>
                        <select className="select select-bordered w-full" name="category" defaultValue="">
                            <option disabled value="">Select a category</option>
                            <option>Drawing & Painting</option>
                            <option>Photography</option>
                            <option>Video Gaming</option>
                            <option>Fishing</option>
                            <option>Running</option>
                            <option>Cooking</option>
                            <option>Reading</option>
                            <option>Writing</option>
                        </select>
                    </div>

                    <div>
                        <label className="label font-semibold">Description</label>
                        <textarea name="description" className="textarea textarea-bordered w-full" placeholder="Describe the group"></textarea>
                    </div>

                    <div>
                        <label className="label font-semibold">Meeting Location</label>
                        <input name="location" type="text" className="input input-bordered w-full" />
                    </div>

                    <div>
                        <label className="label font-semibold">Max Members</label>
                        <input name="maxnumber" type="number" min="1" className="input input-bordered w-full" />
                    </div>

                    <div>
                        <label className="label font-semibold">Start Date</label>
                        <input name="date" type="date" className="input input-bordered w-full" />
                    </div>

                    <div>
                        <label className="label font-semibold">Image URL</label>
                        <input name="photourl" type="url" className="input input-bordered w-full" />
                    </div>

                    <div>
                        <label className="label font-semibold">Your Name</label>
                        <input name="name" defaultValue={user.displayName} type="text" className="input input-bordered w-full bg-gray-100" readOnly />
                    </div>

                    <div>
                        <label className="label font-semibold">Your Email</label>
                        <input name="email" defaultValue={user.email} type="email" className="input input-bordered w-full bg-gray-100" readOnly />
                    </div>

                    <div className="pt-4">
                        <button type="submit" className="btn btn-primary w-full">Create</button>
                    </div>

                </form>
            </div>
        </div>


    );
};

export default CreateGroup;