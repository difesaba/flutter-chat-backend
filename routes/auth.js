
/*
path: api/login
*/
const { Router } = require('express');
const { crearUsuario, login, renewToken } = require('../controllers/auth');
const { check } = require('express-validator');
const { validarCampos } = require('../middlewares/validar-campos');
const { validateJWT } = require('../middlewares/validate-jwt');

const router = Router();

router.post('/new', [
    check('nombre', 'El nombre es obligatorio').not().isEmpty(),
    check('email', 'El email es requierido').isEmail(),
    check('password', 'la contrasena es obligatoria.').not().isEmpty(),
    validarCampos
], crearUsuario);

router.post('/', [
    check('email', 'El email es requierido').isEmail(),
    check('password', 'la contrasena es obligatoria.').not().isEmpty(),
], login);

router.get('/renew',validateJWT, renewToken);


module.exports = router;