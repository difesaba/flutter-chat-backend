const { response } = require('express');
const jwt = require('jsonwebtoken');
const { getTokenFromHeader } = require('../security/getTokenFromHeader');
const { handleError } = require('../errors/handleErrors');
const { handleAuthError } = require('../errors/handleAuthError');

const validateJWT = async (req, res, next) => {
    const token = await getTokenFromHeader(req);
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'No hay token en la peticion'
        });
    }
    try {
        const { uid } = jwt.verify(token, process.env.SECRETORPRIVATEKEY);
        res.uid = uid;
        next();
    } catch (error) {
        return handleAuthError(res, error);
    }

}

module.exports = {
    validateJWT
}