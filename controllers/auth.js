const { response } = require("express")
const Usuario = require("../models/usuario");
const { handleError } = require("../errors/handleErrors");
const { encryptPassword, comparePassword } = require("../security/encrypt");
const { generateJWT } = require("../security/jwt");

const crearUsuario = async (req, res = response) => {

    const { email, password } = req.body;
    const usuario = new Usuario(req.body);
    let token;
    //ecncryptar contrasena
    usuario.password = await encryptPassword(password)
    try {
        const existeEmail = await Usuario.findOne({ email: email });
        if (existeEmail) {
            return res.status(400).json({
                success: false,
                message: 'El correo ya esta registrado'
            });
        }
        await usuario.save();

        //Generar JWT
        token = await generateJWT(usuario.id);

    } catch (error) {
        return handleError(res, error);
    }

    res.status(201).json({
        success: true,
        message: "Usuario creado correctamente",
        data: usuario,
        token
    });
}


const login = async (req, res = response) => {
    const { email, password } = req.body;
    try {
        const usuarioDB = await Usuario.findOne({ email });
        if (!usuarioDB) {
            return res.status(404).json({
                success: false,
                message: 'Email no encontrado'
            });
        }
        //validar passwors
        const validPassword = await comparePassword(password, usuarioDB.password)

        if (!validPassword) {
            return res.status(400).json({
                success: false,
                message: 'La constrasena no es valida'
            });
        }
        //Generar Token
        const token = await generateJWT(usuarioDB.id)

        res.status(200).json({
            success: true,
            message: "Usuario Logeado",
            data: usuarioDB,
            token
        });

    } catch (error) {
        return handleError(res, error);
    }
}

const renewToken = async (req, res = response) => {
    try {
        const uid = req.uid; 
        const usuario = await Usuario.findById(uid);
        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: "Usuario no encontrado"
            });
        }
        const token = await generateJWT(uid);
        return res.status(200).json({
            success: true,
            message: "Token renovado",
            data: usuario,
            token
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error al renovar token"
        });
    }
}


module.exports = {
    crearUsuario,
    login,
    renewToken
}