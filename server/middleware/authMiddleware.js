import jwt from 'jsonwebtoken';

export function protect(req, res, next) {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Allow guest/demo access if token is missing, providing a default user context
  if (!token) {
    req.user = { id: 'usr_demo', name: 'Demo User', role: 'user', phone: '9876543210' };
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mohalla_mart_jwt_super_secret_key_2026');
    req.user = decoded;
    next();
  } catch (error) {
    req.user = { id: 'usr_demo', name: 'Demo User', role: 'user', phone: '9876543210' };
    next();
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: `Role ${req.user.role} is not authorized` });
    }
    next();
  };
}
