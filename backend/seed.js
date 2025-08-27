require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Role = require('./models/role');
const User = require('./models/user');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const existingRoles = await Role.find({});
  if (existingRoles.length === 0) {
    const roles = await Role.insertMany([
      { roleName: 'Admin' },
      { roleName: 'Officer' },
      { roleName: 'Citizen' },
    ]);
    console.log('✅ Roles seeded');

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync('Admin@123', salt);

    await User.create({
      name: 'Demo Admin',
      email: 'admin@govtech.in',
      mobile: '9999999999',
      salt,
      passwordHash,
      role: roles.find(r => r.roleName === 'Admin')._id,
    });

    console.log('✅ Demo Admin user created');
  } else {
    console.log('⚠️ Roles already exist. Skipping seeding.');
  }

  mongoose.disconnect();
};

seed();
