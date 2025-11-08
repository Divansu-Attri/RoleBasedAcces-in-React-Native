// helper middleware to restrict routes by role
module.exports = {
requireAdmin: function (req, res, next) {
if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });
if (req.user.role !== 'Admin') return res.status(403).json({ msg: 'Admin role required' });
next();
},


requireRoles: function (allowedRoles = []) {
return (req, res, next) => {
if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });
if (!allowedRoles.includes(req.user.role)) return res.status(403).json({ msg: 'Forbidden' });
next();
};
}
};