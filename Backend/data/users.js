import bcrypt from "bcryptjs";

const users = [
    {
        name:"Admin User",
        email:"admin@gmail.com",
        isAdmin: true,
        password: bcrypt.hashSync("123456789",10)
    },
    {
        name:"Alex Smith",
        email:"AlexSmity@gmail.com",
        isAdmin: true,
        password: bcrypt.hashSync("123456789",10)
    },
    {
        name:"John doe",
        email:"JohnDoe@gmail.com",
        isAdmin: true,
        password: bcrypt.hashSync("123456789",10)
    },
]

export default users;