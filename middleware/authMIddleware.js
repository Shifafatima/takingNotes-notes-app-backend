const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    console.log(req.header('Authorization'), 'authbtoken')
    const token = req.header('Authorization')?.replace('Bearer ', '');
    console.log(token, 'filtered token')
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }
    try {
        const decoded = jwt.verify(token, "ThisIsASecretKeyForJwtAuth123!@");
        req.user = decoded;
        console.log(decoded, 'decoded')
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = authMiddleware;
