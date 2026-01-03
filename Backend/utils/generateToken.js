import jwt from 'jsonwebtoken'

// const generateToken = (res, userId) => {
//     const token = jwt.sign({
//         userId
//     }, process.env.JWT_SECRET, {
//         expiresIn: '30d'
//     })

//     // set jwt as HTTP-Only cookie
//     res.cookie('jwt', token,
//         {
//             httpOnly: true,
//             sameSite: 'strict',
//             maxAge: 30 * 24 * 60 * 60 * 1000
//         })
// }



const generateToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });

    res.cookie('jwt', token, {
        httpOnly: true,
        secure: false,  // ← Critical for localhost
        sameSite: 'lax', // ← 'strict' blocks cross-port
        maxAge: 30 * 24 * 60 * 60 * 1000,
        // Add domain/path for localhost cross-origin
        domain: 'localhost',  // ← Allows localhost:3000 to read
        path: '/'
    });
};


export default generateToken

