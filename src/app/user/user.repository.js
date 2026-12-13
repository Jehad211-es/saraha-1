import { User } from '../../comman/db/user.model.js';

export async function findUserByEmail(email) {
    return await User.findOne({ email });
}

export async function createUser(userName, email, hashedPassword) {
    const user = await User.create({
        userName,
        email,
        password: hashedPassword
    });

    const userData = user.toObject();
    delete userData.password;

    return userData;
}