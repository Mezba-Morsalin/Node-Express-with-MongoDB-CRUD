export const getUsers = async () => {
    const res = await fetch('http://localhost:1000/users');
    const users = await res.json();
    return users;
}

export const singleUser = async (userId) => {
    const res = await fetch(`http://localhost:1000/users/${userId}`);
    const singleUsers = await res.json();
    return singleUsers;
}