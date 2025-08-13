const bcryptjs = require('bcryptjs');

const encryptPassword = async (password) => {
    const salt = bcryptjs.genSaltSync();
    return bcryptjs.hashSync(password, salt);
}

const comparePassword = async (passwordPlain, hashedPassword) => {
    return bcryptjs.compareSync(passwordPlain, hashedPassword);
}

module.exports = {
    encryptPassword,
    comparePassword
};
