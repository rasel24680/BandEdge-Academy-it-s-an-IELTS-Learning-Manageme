const adminMiddleware = (req, res, next) => {
  if (req.session.user && req.session.user.role === 'admin') {
    next();
  } else {
    res.status(403).send('Access Denied. Admin privileges required.');
  }
};

module.exports = adminMiddleware;
