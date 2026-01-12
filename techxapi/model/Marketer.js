const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const marketerSchema = new Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String,
        default: "https://res.cloudinary.com/dq5puvtne/image/upload/v1740648447/next_crib_avatar_jled2z.jpg"
    },
    emailVerified: {
        type: Boolean,
        default: false
    },
    otp: {
        type: String
    },
    otpExpires: {
        type: Date
    },
    password: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    userType: {
        type: String,
        required: true,
        enum: ["student", "marketer"]
    },
    marketerId: {
        type: String,
        required: false
    },

    // TIER SYSTEM (Based on total referrals)
    currentTier: {
        type: Number,
        default: 1,
        min: 1,
        max: 5
    },
    totalDirectReferrals: {
        type: Number,
        default: 0
    },
    totalChildReferrals: {
        type: Number,
        default: 0
    },

    // MONTHLY PERFORMANCE TRACKING (for tier targets)
    monthlyReferrals: {
        type: Number,
        default: 0,
        description: "Referrals made in current month"
    },
    lastMonthReset: {
        type: Date,
        default: Date.now,
        description: "Last time monthly counter was reset"
    },
    monthlyPerformanceHistory: [{
        month: { type: Date },
        referrals: { type: Number },
        target: { type: Number },
        metTarget: { type: Boolean }
    }],

    // PARENT-CHILD HIERARCHY (Multi-Level Marketing)
    parentMarketer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Marketer",
        default: null
    },
    childMarketers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Marketer"
    }],

    // PRO STATUS (3 direct + 2 child referrals)
    isPRO: {
        type: Boolean,
        default: false
    },
    proQualifiedAt: {
        type: Date,
        default: null
    },

    // CADRE/PARTNER LEVEL
    partnerLevel: {
        type: String,
        enum: ['silver', 'gold', 'platinum'],
        default: 'silver'
    },
    partnerLevelUpgradedAt: {
        type: Date,
        default: null
    },

    // MILESTONE BONUSES (6th, 12th, 18th, 24th, 31st+)
    milestoneRewards: [{
        referralNumber: { type: Number, required: true },
        bonusPercentage: { type: Number, required: true },
        amount: { type: Number, required: true },
        earnedAt: { type: Date, default: Date.now }
    }],

    // REFERRAL TRACKING
    directReferredStudents: [{
        type: mongoose.Types.ObjectId,
        ref: "Student"
    }],
    indirectReferredStudents: [{
        student: { type: mongoose.Types.ObjectId, ref: "Student" },
        referredBy: { type: mongoose.Types.ObjectId, ref: "Marketer" } // The child marketer who referred this student
    }],

    // Keep old field for backward compatibility (will be deprecated)
    referredStudents: [{
        type: mongoose.Types.ObjectId,
        ref: "Student",
        required: false
    }],

    commissions: [
        {
            student: { type: mongoose.Types.ObjectId, ref: "Student", required: true },
            amountEarned: { type: Number, required: true },
            commissionType: {
                type: String,
                enum: ['direct', 'indirect', 'milestone'],
                default: 'direct'
            },
            tier: { type: Number },
            reference: { type: String, required: true },
            paymentDate: { type: Date, default: Date.now }
        }
    ],
    withdrawals: [
        {
            amount: { type: Number, required: true },
            paymentDate: { type: Date, default: Date.now }
        }
    ],
    uniquePin: {
        type: String,
        default: null
    },
    balance: {
        type: Number,
        default: 0
    },
    withdrawalHistory: [
        {
            withdrawalId: { type: mongoose.Schema.Types.ObjectId, ref: "Withdrawal" },
            amount: { type: Number, required: true },
            status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
            processedAt: { type: Date, default: Date.now }
        }
    ],
    totalWithdrawn: {
        type: Number,
        default: 0
    },
    bankDetails: {
        accountName: {
            type: String,
            trim: true,
            default: null,
        },
        accountNumber: {
            type: String,
            trim: true,
            default: null,
        },
        bankName: {
            type: String,
            trim: true,
            default: null,
        },
    },
    resetPasswordToken: {
        type: String
    },
    resetPasswordExpires: {
        type: Date
    }
}, { timestamps: true });

module.exports = mongoose.model("Marketer", marketerSchema);

