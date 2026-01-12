const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Admin = require('./model/Admin'); // Adjust path if needed

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log('Connected to MongoDB');

        const adminEmail = 'admin@techx.com';
        const existingAdmin = await Admin.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log('Admin already exists');
            process.exit(0);
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const newAdmin = new Admin({
            firstName: 'Super',
            lastName: 'Admin',
            email: adminEmail,
            password: hashedPassword,
            role: 'superadmin',
            emailVerified: true
        });

        await newAdmin.save();
        console.log('Super Admin created successfully');
        console.log('Email: admin@techx.com');
        console.log('Password: password123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
