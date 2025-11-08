const mongoose = require('mongoose');


const rolesEnum = [
'Employee',
'Manager',
'Admin',
'Project Manager',
'HR',
'Sales Executive',
'Sales Manager',
'Technical Support Engineer',
'Digital Marketing Specialist'
];


const UserSchema = new mongoose.Schema(
{
name: { type: String, required: true, trim: true },
email: { type: String, required: true, unique: true, lowercase: true, trim: true },
password: { type: String, required: true },
role: { type: String, enum: rolesEnum, default: 'Employee' },
},
{ timestamps: true }
);


module.exports = mongoose.model('User', UserSchema);
module.exports.rolesEnum = rolesEnum; // export for reuse