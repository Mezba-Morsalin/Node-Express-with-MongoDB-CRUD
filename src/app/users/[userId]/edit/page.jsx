import { updatedUser } from '@/app/lib/action';
import { singleUser } from '@/app/lib/data';
import { Button, Input, Label, Modal, TextField } from '@heroui/react';
import React from 'react';

const UserEditPage = async ({params}) => {
    const {userId} = await params;
    const user = await singleUser(userId);

    const updateUserAction = async (formData) => {
        "use server"
        return updatedUser(userId, formData);
    }
    return (
        <div>
            <h2>Edit Page : {user.name}</h2>
            <div className='w-1/3 mx-auto'>
                <form action={updateUserAction} className="flex flex-col gap-4">
                              <TextField className="w-full" defaultValue={user?.name} name="name" type="text">
                                <Label>Name</Label>
                                <Input placeholder="Enter your name" />
                              </TextField>
                              <TextField className="w-full" defaultValue={user?.email} name="email" type="email">
                                <Label>Email</Label>
                                <Input placeholder="Enter your email" />
                              </TextField>
                              <TextField className="w-full" defaultValue={user.country} name="country" type="text">
                                <Label>Country</Label>
                                <Input placeholder="Enter Country Name" />
                              </TextField>
                              <TextField className="w-full" defaultValue={user.age} name="age" type="number">
                                <Label>Age</Label>
                                <Input placeholder="Enter Your Age" />
                              </TextField>
                              <TextField className="w-full" defaultValue={user.skills} name="skills" type="text">
                                <Label>Skills</Label>
                                <Input placeholder="Add Your Skills" />
                              </TextField>
                              <Modal.Footer>
                          <div className='flex gap-3'>
                            <Button slot="close" variant="secondary">
                            Cancel
                          </Button>
                          <Button type='submit' slot="close">Update User</Button>
                          </div>
                        </Modal.Footer>
                            </form>
            </div>
        </div>
    );
};

export default UserEditPage;