
const handleAuthError = (res, error) => {
    if (!error) {
        return res.status(500).json({
            success: false,
            message: 'Error interno de autenticación'
        });
    }

    if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
            success: false,
            message: 'Token expirado'
        });
    }

    if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
            success: false,
            message: 'Token inválido'
        });
    }

    return res.status(500).json({
        success: false,
        message: 'Error interno al validar el token'
    });
};

module.exports = { handleAuthError };
