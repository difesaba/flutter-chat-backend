const jwt = require("jsonwebtoken");

const generateJWT = (uid) => {
    return new Promise((resolve, reject) => {
        const payload = { uid };
        jwt.sign(payload, process.env.SECRETORPRIVATEKEY, {
            expiresIn: '24h'
        }, (err, token) => {
            if (err) {
                //nose peudo crear el token
                console.log(err)
                reject('No se puedo generar el JWT')
            } else {
                //TOKEN
                resolve(token)
            }
        })
    })
}

module.exports = {
    generateJWT
}