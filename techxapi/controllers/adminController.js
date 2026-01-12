const Marketer = require("../model/Marketer");
const Student = require("../model/Student");
const Admin = require("../model/Admin");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const nodemailer = require('nodemailer');
const jwt = require("jsonwebtoken");
const crypto = require('crypto');
const Notification = require("../model/Notification");
const { isValidObjectId, isValidUserModel, sendRealTimeNotification } = require("../utils/notificationMiddleware");
const dotenv = require("dotenv");
dotenv.config();


// Setup nodemailer transporter
const transporter = nodemailer.createTransport({
    host: process.env.HOST,
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    },
    tls: {
        rejectUnauthorized: false, // Bypasses the SSL certificate check
    },
});


// create super Admin
const createSuperAdmin = async (req, res, next) => {
        const { firstName, lastName, email, password, confirmPassword } = req.body;

        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "Fill in all details" });
        }
    
        const newEmail = email.toLowerCase();

        let existingUser;
        try {
            existingUser = await Admin.findOne({ email: newEmail });
        } catch (err) {
            return res.status(500).json({ message: "ERROR!!! Validation interrupted" });
        }

        if (existingUser) {
            return res.status(400).json({ message: "Pre-existing Member. Please use the Login page instead." });
        }
    
        if (password.trim().length < 8) {
            return res.status(400).json({ message: "Password is too short. It must be at least 8 characters long." });
        }
    
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match." });
        }
    
        // Check if a superadmin already exists
        const existingSuperAdmin = await Admin.findOne({ role: 'superadmin' });
        if (existingSuperAdmin) {
          return res.status(400).json({ message: 'Super Admin already exists!' });
        }

        // Hash password before saving
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Generate verification token
        const otp = crypto.randomBytes(32).toString('hex');
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // Expires in 24 hours


        const newSuperAdmin = new Admin({
          firstName,
          lastName,
          email: newEmail,
          password: hashedPassword,
          role: 'superadmin',
          otp,
          otpExpires,
          emailVerified: false,
        });

        const verificationLink = `https://api.techx-app.com/admin/verify-email?token=${otp}`;

        const mailOptions = {
            from: process.env.EMAIL,
            to: newEmail,
            subject: 'Verify Your Email - TechX Super Admin',
            html: `
                <div style="font-family: Arial, sans-serif;">
                    <h3>Hi, ${firstName}!</h3>
                    <p>Click the link below to verify your email and activate your Super Admin account:</p>
                    <a href="${verificationLink}" style="display: inline-block; padding: 10px 15px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">
                        Verify Email
                    </a>
                    <p>This link will expire in 10 minutes.</p>
                </div>
            `
        };
        
        try {
            // **SEND EMAIL BEFORE SAVING USER**
            await transporter.sendMail(mailOptions);
    
            // If email is sent successfully, create user
            const newUser = new Admin(newSuperAdmin);
            await newUser.save();
    
            return res.status(201).json({ 
                newUser, 
                message: `Account successfully created. Welcome to TechX! Kindly check your mail for a token sent for email verification.` 
            });
    
        } catch (err) {
            console.error('Error sending email:', err);
            return res.status(500).json({ message: "An error occurred. Account not created." });
        }
};


const createAdmin = async (req, res) => {
    const { firstName, lastName, email, password, confirmPassword } = req.body;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        return res.status(400).json({ message: "All fields are required." });
    }

    const newEmail = email.toLowerCase();

    // Check if the admin already exists
    const existingAdmin = await Admin.findOne({ email: newEmail });
    if (existingAdmin) {
        return res.status(400).json({ message: "Admin with this email already exists." });
    }

    if (password.trim().length < 8) {
        return res.status(400).json({ message: "Password is too short. It must be at least 8 characters long." });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ message: "Passwords do not match." });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a new Admin
    const newAdmin = new Admin({
        firstName,
        lastName,
        email: newEmail,
        password: hashedPassword,
        role: "admin", // Ensure the role is set
    });

    const loginLink = "https://techx.pageinnovations.com.ng/admin/login";

    const mailOptions = {
        from: process.env.EMAIL,
        to: newEmail,
        subject: 'Dear Admin',
        html: `
            <div style="font-family: Arial, sans-serif;">
                <h3>Hi, ${firstName}!</h3>
                <p>Here are the necessary information for your TechX Admin account:</p>
                <p>
                First Name: ${firstName}, <br>
                Last Name: ${lastName}, <br>
                email: ${newEmail}, <br>
                password: ${confirmPassword} <br>
                </p>

                <a href="${loginLink}" style="display: inline-block; padding: 10px 15px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">
                    Log in here
                </a>
                <p>PS: You will be required to verify your account via a link that will be send to your email on your first log-in attempt.</p>
            </div>
        `,
    };

    try {
        // **SEND EMAIL BEFORE SAVING USER**
        await transporter.sendMail(mailOptions);
    
        // If email is sent successfully, create user
        await newAdmin.save();

        return res.status(201).json({ 
            newAdmin, 
            message: `Account successfully created. Account details has been sent to the email provided` 
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error creating admin.", error: error.message });
    }
};


const verifyEmail = async (req, res) => {
    const { token } = req.query;

    if (!token) {
        // return res.status(400).json({ message: "Invalid or missing verification token." });
        return res.redirect("https://techx.pageinnovations.com.ng/admin/verify/verification-failed");
    }

    let user;
    try {
        user = await Admin.findOne({ otp: token });
    } catch (error) {
        //return res.status(500).json({ message: "Request not completed" });
        return res.redirect("https://techx.pageinnovations.com.ng/admin/verify/verification-failed");
    }

    if (!user) {
        //return res.status(400).json({ message: "Invalid or expired token." });
        return res.redirect("https://techx.pageinnovations.com.ng/admin/verify/verification-failed");
    }

    if (user.emailVerified) {
        //return res.status(400).json({ message: "User already verified." });
        return res.redirect("https://techx.pageinnovations.com.ng/admin/verify/email-verified");
    }

    if (new Date() > new Date(user.otpExpires)) {
        // Generate new OTP
        const newOtp = crypto.randomBytes(32).toString('hex');
        user.otp = newOtp;
        user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiration
        await user.save();

        // Send new verification email
        const newVerificationLink = `https://api.techx-app.com/admin/verify-email?token=${newOtp}`;
        
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: user.email,
            subject: "New Email Verification Link",
            html: `<p>Your previous link expired. Click <a href="${newVerificationLink}">here</a> to verify your email. This link will expire in 10 minutes.</p>`,
        });

        //return res.status(400).json({ message: "Verification link expired. A new one has been sent to your email." });
        return res.redirect("https://techx.pageinnovations.com.ng/admin/verify/token-expired");
    }

    // Activate account
    user.emailVerified = true;
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    // return res.status(200).json({
    //     message: "Email verified successfully! You can now log in.",
    // });
    
    return res.redirect("https://techx.pageinnovations.com.ng/admin/verify/verification-successful");
};


const resendEmail = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    const newEmail = email.toLowerCase();

    let user;
    try {
        user = await Admin.findOne({ email: newEmail });
    } catch (err) {
        return res.status(500).json({ message: "ERROR!!! Validation interrupted" });
    }

    if (!user) {
        return res.status(400).json({ message: "User not found." });
    }

    if (user.emailVerified) {
        return res.status(400).json({ message: "User already verified." });
    }

    // Generate new verification token
    const newToken = crypto.randomBytes(32).toString('hex');
    user.otp = newToken;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiration
    await user.save();

    // Create verification link
    const verificationLink = `https://api.techx-app.com/admin/verify-email?token=${newToken}`;

    const mailOptions = {
        from: process.env.EMAIL,
        to: newEmail,
        subject: 'Verify Your Email - TechX',
        html: `
            <div style="font-family: Arial, sans-serif;">
                <h3 style="color: #007bff;">Email Verification - TechX</h3>
                <p>Click the link below to verify your email:</p>
                <a href="${verificationLink}" 
                    style="display: inline-block; padding: 10px 15px; background-color: #007bff; 
                           color: white; text-decoration: none; border-radius: 5px;">
                    Verify Email
                </a>
                <p>This link will expire in <strong>10 minutes</strong>.</p>
            </div>`
    };

    try {
        await transporter.sendMail(mailOptions);
        return res.status(200).json({ message: "Verification email sent successfully. Check your inbox." });
    } catch (err) {
        console.error("Error sending email:", err);
        return res.status(500).json({ message: "Error sending verification email." });
    }
};


const logIn = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Fill in all details." });
    }

    const newEmail = email.toLowerCase();

    try {
        // Find user by email
        const existingUser = await Admin.findOne({ email: newEmail });

        if (!existingUser) {
            return res.status(404).json({ message: "Email or Password is invalid." });
        }

        // Check if email is verified, if not, send a verification link
        if (!existingUser.emailVerified) {
            // Generate a unique verification token
            const newOtp = crypto.randomBytes(32).toString('hex');

            // Save token in database
            existingUser.otp = newOtp;
            existingUser.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins expiry
            await existingUser.save();

            // Construct verification link
            const verificationLink = `https://api.techx-app.com/admin/verify-email?token=${newOtp}`;

            const mailOptions = {
                from: process.env.EMAIL,
                to: newEmail,
                subject: "Verify Your Email - TechX",
                html: `<div style="font-family: Arial, sans-serif;">
                            <h3 style="color: #007bff;">Verify Your Email</h3>
                            <p>Click the link below to verify your email:</p>
                            <a href="${verificationLink}" style="display: inline-block; padding: 10px 20px; background: #007bff; color: #fff; text-decoration: none; border-radius: 5px;">
                                Verify Email
                            </a>
                            <p>This link will expire in <strong>10 mins</strong>.</p>
                        </div>`,
            };

            transporter.sendMail(mailOptions, (err, info) => {
                if (err) {
                    console.log("Error sending email: ", err);
                    return res.status(500).json({ message: "Error sending verification email." });
                }
                console.log("Verification email sent: ", info.response);
            });

            return res.status(400).json({
                message: "Please verify your email before logging in. A verification link has been sent to your email.",
            });
        }

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);

        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Password is invalid." });
        }

        // Generate JWT token
        const { _id: id, firstName, lastName, role } = existingUser;
        const token = jwt.sign(
            { id, firstName, lastName, email, role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.set("Authorization", `Bearer ${token}`);

        return res.status(200).json({
            message: "Login successful",
            token,
            id,
            name: `${firstName} ${lastName}`,
            email,
            role
        });
    } catch (err) {
        return res.status(500).json({ message: "ERROR!!! Validation interrupted" });
    }
};


// Forgot Password - Generate Reset Token and Send Email
const forgotPassword = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    const newEmail = email.toLowerCase();

    try {
        const user = await Admin.findOne({ email: newEmail });

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        // Generate secure token
        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes expiry
        await user.save();

        // Reset link
        const resetLink = `https://api.techx-app.com/admin/reset-password/${resetToken}`;

        // Email options
        const mailOptions = {
            from: process.env.EMAIL,
            to: user.email,
            subject: "Password Reset Request",
            html: `<div style="font-family: Arial, sans-serif;">
                        <h3 style="color: #007bff;">You requested a password reset.</h3>
                        <p>Click the link below to reset your password:</p>
                        <a href="${resetLink}" style="display: inline-block; padding: 10px 15px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
                        <p>This link will expire in <strong>10 minutes</strong>.</p>
                    </div>`,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        res.status(200).json({ message: "Password reset link sent to your email." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error processing request", error: error.message });
    }
};

// Verify Reset Token and Reset Password
const verifyResetEmail = async (req, res) => {
    const { token } = req.params;
    const { newPassword, confirmPassword } = req.body;

    if (!token || !newPassword || !confirmPassword) {
        return res.status(400).json({ message: "All fields are required." });
    }

    try {
        const user = await Admin.findOne({ resetPasswordToken: token });

        if (!user || user.resetPasswordExpires < Date.now()) {
            return res.status(400).json({ message: "Invalid or expired reset token." });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long." });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match." });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);

        // Clear reset token fields
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        return res.status(200).json({ message: "Password reset successful. You can now log in." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error processing request", error: error.message });
    }
};

const deleteAdmin = async (req, res) => {
    const { id } = req.params;

    try {
        // Find admin by ID
        const admin = await Admin.findById(id);

        if (!admin) {
            return res.status(404).json({ message: "Admin not found." });
        }

        // Prevent deleting super admins
        if (admin.role === "superadmin") {
            return res.status(403).json({ message: "You cannot delete a super admin." });
        }

        await Admin.findByIdAndDelete(id);

        return res.status(200).json({ message: "Admin deleted successfully." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error deleting admin.", error: error.message });
    }
};


module.exports = {
    createSuperAdmin,
    createAdmin,
    verifyEmail,
    resendEmail,
    logIn,
    forgotPassword,
    verifyResetEmail,
    deleteAdmin
}