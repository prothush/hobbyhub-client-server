import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const UpdateGroup = () => {
    const group = useLoaderData()
    const { _id } = group
    const navigate= useNavigate()

    const handleGroupUpdate = (e) => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form)

        const groupname= formData.get("groupname")
        const category= formData.get("category")
        const description= formData.get("description")
        const location= formData.get("location")
        const maxnumber= formData.get("maxnumber")
        const date= formData.get("date")
        const photourl= formData.get("photourl")


        const updatedData={groupname, category, description, location, maxnumber, date, photourl}

        // const {updatedData} = Object.fromEntries(formData.entries())


        

        fetch(`https://b11a10-server-side-prothush.vercel.app/groups/${_id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Group info update successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    navigate("/myGroups")
                    
                }
            })
    }


    return (
        <div>
            <div className="max-w-3xl mx-auto p-6 mt-10 bg-base-100 shadow-md rounded-lg">
                <h2 className="text-3xl font-bold text-center mb-8">Update your group</h2>

                <form className="space-y-6" onSubmit={handleGroupUpdate}>

                    <div>
                        <label className="label font-semibold">Group Name</label>
                        <input type="text" name="groupname" placeholder="Enter group name" className="input input-bordered w-full" defaultValue={group.groupname} />
                    </div>

                    <div>
                        <label className="label font-semibold">Hobby Category</label>
                        <select className="select select-bordered w-full" name="category" defaultValue={group.category}>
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
                        <textarea name="description" className="textarea textarea-bordered w-full" placeholder="Describe the group" defaultValue={group.description}></textarea>
                    </div>

                    <div>
                        <label className="label font-semibold">Meeting Location</label>
                        <input name="location" type="text" className="input input-bordered w-full" defaultValue={group.location} />
                    </div>

                    <div>
                        <label className="label font-semibold">Max Members</label>
                        <input name="maxnumber" type="number" min="1" className="input input-bordered w-full" defaultValue={group.maxnumber} />
                    </div>

                    <div>
                        <label className="label font-semibold">Start Date</label>
                        <input name="date" type="date" className="input input-bordered w-full" defaultValue={group.date} />
                    </div>

                    <div>
                        <label className="label font-semibold">Image URL</label>
                        <input name="photourl" type="url" className="input input-bordered w-full" defaultValue={group.photourl} />
                    </div>

                    <div>
                        <label className="label font-semibold">Name</label>
                        <input name="location" type="text" className="input input-bordered w-full" defaultValue={group.name} readOnly />
                    </div>

                    <div>
                        <label className="label font-semibold">Email</label>
                        <input name="location" type="email" className="input input-bordered w-full" defaultValue={group.email} readOnly/>
                    </div>

                    <div className="pt-4">
                        <button type="submit" className="btn btn-primary w-full">Update</button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default UpdateGroup;