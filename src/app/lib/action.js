import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const createUser = async (formData) => {
    "use server"
    const newUser = Object.fromEntries(formData.entries());

    newUser.skills = newUser.skills.split(",").map(skill => skill.trim());
    
    const res = await fetch('http://localhost:1000/users', {
        method : 'POST',
        headers : {
            'content-type' : 'application/json'
        },
        body : JSON.stringify(newUser)
    });
    const data = await res.json();
    if (data.insertedId) {
        revalidatePath('/users')
    }
    return data; 
}

export const updatedUser = async (userId, formData) => {
    "use server"

    const updateUser = Object.fromEntries(formData.entries());

    updateUser.skills = updateUser.skills.split(",").map(skill => skill.trim());

    const res = await fetch(`http://localhost:1000/users/${userId}`, {
        method : 'PATCH',
        headers : {
            'content-type' : 'application/json'
        },
        body : JSON.stringify(updateUser)
    });

    const data = await res.json();

    if(data.modifiedCount > 0) {
        revalidatePath('/users');
        redirect('/users');
    }

}

export const deleteUser = async (userId) => {
    "use server"
    const res = await fetch(`http://localhost:1000/users/${userId}`, {
        method : "DELETE"
    });
    const data = await res.json();

    if (data.deletedCount > 0) {
        revalidatePath('/users');
    }
    return data
};