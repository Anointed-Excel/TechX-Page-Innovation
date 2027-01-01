# TechX Project - Complete Documentation

**Last Updated:** January 8, 2026
**Version:** 2.0 (Multi-Level Referral System)

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Technology Stack](#technology-stack)
4. [Referral System (NEW)](#referral-system-new)
5. [Database Schemas](#database-schemas)
6. [API Endpoints](#api-endpoints)
7. [Frontend Applications](#frontend-applications)
8. [What's Implemented](#whats-implemented)
9. [What's Missing](#whats-missing)
10. [How to Run the Project](#how-to-run-the-project)
11. [Testing Guide](#testing-guide)
12. [Next Steps](#next-steps)

---

## 1. Project Overview

**TechX** is an educational platform with a sophisticated multi-level marketing (MLM) referral system. The platform allows:
- **Students** to enroll in courses and make payments
- **Marketers (Affiliates)** to refer students and other marketers, earning tiered commissions
- **Admins** to manage the entire platform

### Key Features
- ✅ Tiered commission system (5 tiers)
- ✅ Multi-level marketing (parent-child hierarchy)
- ✅ PRO status qualification system
- ✅ Milestone bonuses (20%, 30%, 40%, 50%)
- ✅ Partner levels (Silver, Gold, Platinum)
- ✅ Digital wallet with withdrawals
- ✅ Paystack payment integration
- ✅ Email verification system
- ✅ Real-time notifications (Socket.IO)

---

## 2. Project Structure

```
Desktop/
├── TechX Page Innovatons/              # MAIN PROJECT FOLDER
│   ├── techxapi/                        # Backend API (Node.js + Express + MongoDB)
│   │   ├── model/                       # MongoDB Schemas
│   │   │   ├── Student.js               # Student accounts
│   │   │   ├── Marketer.js              # Marketer accounts (UPDATED with tier system)
│   │   │   ├── Admin.js                 # Admin accounts
│   │   │   ├── Course.js                # Courses
│   │   │   ├── Withdrawal.js            # Withdrawal requests
│   │   │   └── Notification.js          # In-app notifications
│   │   ├── controllers/                 # Business logic
│   │   │   ├── authController.js        # Signup, login, verification (UPDATED)
│   │   │   ├── paymentController.js     # Payment processing (UPDATED)
│   │   │   ├── studentController.js     # Student operations
│   │   │   ├── marketerController.js    # Marketer operations
│   │   │   ├── adminController.js       # Admin operations
│   │   │   ├── courseController.js      # Course CRUD
│   │   │   ├── walletController.js      # Wallet & PIN management
│   │   │   ├── withdrawalController.js  # Withdrawal management
│   │   │   └── notificationController.js # Notifications
│   │   ├── routes/                      # API routes
│   │   │   ├── AuthRoutes.js
│   │   │   ├── StudentRoutes.js
│   │   │   ├── MarketerRoutes.js
│   │   │   ├── AdminRoutes.js
│   │   │   ├── CourseRoutes.js
│   │   │   ├── PaymentRoutes.js
│   │   │   ├── WalletRoutes.js
│   │   │   ├── WithdrawalRoutes.js
│   │   │   └── NotificationRoutes.js
│   │   ├── utils/                       # Helper functions
│   │   │   ├── authMiddleware.js        # JWT & role verification
│   │   │   ├── referralHelper.js        # NEW: Tier calculation helpers
│   │   │   ├── notificationMiddleware.js # Real-time notifications
│   │   │   ├── cloudinary.js            # Image upload config
│   │   │   ├── upload.js                # Multer config
│   │   │   ├── errorMiddleware.js       # Error handling
│   │   │   └── bank.json                # 46 Nigerian banks
│   │   ├── app.js                       # Main server file
│   │   ├── package.json
│   │   └── .env                         # Environment variables
│   │
│   ├── tech-x-admin-dashboard/         # Admin Dashboard (React + Vite)
│   │   ├── src/
│   │   │   ├── pages/                   # All pages
│   │   │   │   ├── Login.jsx            # Admin login
│   │   │   │   ├── Home.jsx             # Dashboard home
│   │   │   │   ├── Student.jsx          # Student list
│   │   │   │   ├── AddStudent.jsx       # Register student (HAS REFERRAL CODE FIELD)
│   │   │   │   ├── Affiliate.jsx        # Marketer list (UPDATED with tier info)
│   │   │   │   ├── AddAffiliate.jsx     # Register marketer (HAS REFERRAL CODE FIELD)
│   │   │   │   ├── Admin.jsx            # Admin management
│   │   │   │   ├── AddAdmin.jsx         # Create admin
│   │   │   │   ├── Course.jsx           # Course list
│   │   │   │   ├── AddCourse.jsx        # Create course
│   │   │   │   ├── EditCourse.jsx       # Edit course
│   │   │   │   ├── StudentPayment.jsx   # Student withdrawals
│   │   │   │   ├── AffiliatePayment.jsx # Marketer withdrawals
│   │   │   │   └── Verification.jsx     # Email verification
│   │   │   ├── components/              # Reusable components
│   │   │   │   ├── Layout.jsx           # Dashboard layout
│   │   │   │   ├── ProtectedRoute.jsx   # Auth guard
│   │   │   │   ├── AppContext.jsx       # Global state
│   │   │   │   └── WithdrawalRequest.jsx # Withdrawal UI
│   │   │   ├── App.jsx                  # Main routing
│   │   │   └── main.jsx
│   │   ├── package.json
│   │   └── vite.config.js
│   │
│   └── PAGE INNOVATIONS REFERAL PROGRAM MODEL.pdf  # Referral system specs
│
└── techx2/                              # SECONDARY FOLDER (Old versions)
    ├── techx/frontend/                  # Student Public App (React)
    │   ├── src/
    │   │   ├── pages/
    │   │   │   ├── LandingPage/         # Public landing page
    │   │   │   ├── LoginSignupPage/     # Student signup (HAS REFERRAL CODE)
    │   │   │   └── AdminDashboard/      # Basic admin view
    │   │   └── components/
    │   └── package.json
    │
    ├── TECHX-NODEJS/                    # Old backend (possibly deprecated)
    └── TechX landing page (copy)/       # Marketing landing page
```

---

## 3. Technology Stack

### Backend (techxapi/)
- **Runtime:** Node.js
- **Framework:** Express.js v4.21.2
- **Database:** MongoDB with Mongoose v8.9.6
- **Authentication:** JWT (jsonwebtoken v9.0.2), bcryptjs v2.4.3
- **Payment:** Paystack API (axios v1.7.9)
- **Email:** Nodemailer v6.10.0
- **File Upload:** Multer v1.4.5, Cloudinary v1.41.3
- **Real-time:** Socket.IO v4.8.1
- **Security:** Cookie-parser, CORS

### Frontend (tech-x-admin-dashboard/)
- **Framework:** React v19.1.0
- **Build Tool:** Vite v6.3.5
- **Routing:** React Router DOM v7.6.2
- **Styling:** Tailwind CSS v3.4.17
- **Charts:** Chart.js v4.4.9
- **Icons:** React Icons v5.5.0
- **PDF:** jsPDF v3.0.1

### Frontend (techx2/techx/frontend/) - Student App
- **Framework:** React v18.3.1
- **Routing:** React Router DOM v6.25.1
- **HTTP Client:** Axios v1.7.7
- **Styling:** Tailwind CSS v3.4.14
- **Icons:** React Icons, Heroicons

---

## 4. Referral System (NEW)

### 📊 Page Innovations Referral Reward System

Based on: `PAGE INNOVATIONS REFERAL PROGRAM MODEL.pdf`

#### A. Tier System

Marketers are assigned to tiers based on their **total direct referrals** (students):

| Tier | Referral Range | Commission Rate | Milestone Bonus | Monthly Target |
|------|----------------|-----------------|-----------------|----------------|
| **Tier 1** | 1-5 students | 8% | 6th @ 20% | 5/month |
| **Tier 2** | 7-11 students | 10% | 12th @ 30% | 6/month |
| **Tier 3** | 13-17 students | 12% | 18th @ 40% | 7/month |
| **Tier 4** | 18-23 students | 15% | 24th @ 50% | 8/month |
| **Tier 5** | 25+ students | 15% | 31st+ @ 50% | 9/month |

**Auto-upgrade:** Tier automatically increases when referral count reaches next threshold.

#### B. PRO Status

**Requirement:** 3 direct student referrals + 2 child marketer referrals

**Benefits:**
- Eligible for milestone bonuses
- Enhanced status in system

**How it works:**
- Marketer must recruit at least 3 students (direct)
- Marketer must recruit at least 2 other marketers (children)
- System automatically grants PRO status when both conditions are met

#### C. Milestone Bonuses

Special one-time bonuses awarded on specific referrals (PRO status required):

| Referral # | Bonus | Example (₦100,000 course) |
|------------|-------|---------------------------|
| 6th | 20% | ₦20,000 |
| 12th | 30% | ₦30,000 |
| 18th | 40% | ₦40,000 |
| 24th | 50% | ₦50,000 |
| 31st+ | 50% | ₦50,000 (every referral from 31st onwards) |

**Important:** Milestone bonuses are ONLY paid if marketer has PRO status at the time.

#### D. Multi-Level Marketing (Parent-Child System)

Marketers can recruit other marketers, creating a hierarchy:
- **Parent Marketer:** The original marketer who recruited another marketer
- **Child Marketer:** The newly recruited marketer

**Commission Split:**

When a child marketer's student makes a payment, the commission is split:

| Tier | Child Gets | Parent Gets | Total Commission |
|------|------------|-------------|------------------|
| Tier 1 | 6% | 2% | 8% |
| Tier 2 | 8% | 2% | 10% |
| Tier 3 | 10% | 2% | 12% |
| Tier 4 | 12% | 3% | 15% |

**Example:**
- Marketer A recruits Marketer B (B becomes child of A)
- Marketer B refers Student X
- Student X pays ₦100,000 for a course
- If Marketer B is Tier 1:
  - Marketer B gets: ₦6,000 (6%)
  - Marketer A gets: ₦2,000 (2%)

#### E. Partner Levels (Cadre)

Based on total direct referrals:

| Level | Requirement | Benefits |
|-------|-------------|----------|
| **Silver** | 1-30 referrals | Standard outright payments |
| **Gold** | 31-61 referrals | Outright payments + Shareholder status + End-year benefits |
| **Platinum** | 62+ referrals | Outright payments + Shareholder status + Mid-year + End-year benefits |

**Auto-upgrade:** Partner level automatically increases when referral count reaches threshold.

#### F. How Registration Works

##### Marketer Registration:
```javascript
POST /auth/signup
{
  "firstName": "Jane",
  "lastName": "Marketer",
  "email": "jane@example.com",
  "password": "<your-password>",
  "confirmPassword": "<your-password>",
  "phoneNumber": "1234567890",
  "location": "Lagos",
  "userType": "marketer",
  "referrerID": "123456"  // OPTIONAL: Parent marketer's ID
}
```

**What happens:**
1. System generates unique 6-digit marketer ID
2. If `referrerID` provided:
   - Finds parent marketer
   - Creates parent-child relationship
   - Updates parent's `childMarketers` array
   - Updates parent's `totalChildReferrals`
   - Checks if parent now qualifies for PRO status
3. Marketer starts at Tier 1, Silver level, no PRO status
4. Email verification sent

##### Student Registration:
```javascript
POST /auth/signup
{
  "firstName": "John",
  "lastName": "Student",
  "email": "john@example.com",
  "password": "<your-password>",
  "confirmPassword": "<your-password>",
  "phoneNumber": "0987654321",
  "location": "Abuja",
  "userType": "student",
  "referrerID": "123456"  // OPTIONAL: Marketer's ID
}
```

**What happens:**
1. If `referrerID` provided:
   - Finds marketer by marketer ID
   - Links student to marketer
   - Adds student to marketer's `referredStudents` array
2. Student registered but NOT counted in marketer's total until first payment

#### G. How Commission Works (Payment Flow)

When a student makes a payment:

**Step 1: Payment Received**
```javascript
POST /pay/webhook  // Paystack webhook
```

**Step 2: Commission Processing** (in `updateMarketerBalance()`)

1. **Find Marketer**
   - Get student's referrer

2. **Check if First Payment**
   - If yes, increment `totalDirectReferrals`
   - Add to `directReferredStudents` array

3. **Calculate Tier**
   - Based on new `totalDirectReferrals` count
   - Auto-upgrade tier if threshold reached

4. **Check Milestone**
   - If this is a milestone referral (6th, 12th, 18th, 24th, 31st+)
   - AND marketer has PRO status
   - Calculate and award milestone bonus

5. **Calculate Commission**
   - Get commission rate based on tier (8%, 10%, 12%, 15%)
   - Calculate commission: `amount × rate`

6. **Check for Parent**
   - If marketer has a parent:
     - Split commission child/parent
     - Credit child's share to child
     - Credit parent's share to parent
     - Add to parent's `indirectReferredStudents`
   - If no parent:
     - Credit full commission to marketer

7. **Update PRO Status**
   - Check: 3 direct + 2 child referrals?
   - If yes and not already PRO: Grant PRO status

8. **Update Partner Level**
   - Check total referrals
   - Auto-upgrade to Gold (31) or Platinum (62) if threshold reached

9. **Save All Changes**

**Console Logs:**
The system outputs detailed logs:
```
=== Processing Commission for Marketer 123456 ===
Added student to direct referrals. Total: 6
🎉 Tier upgraded from 1 to 2!
💰 Milestone Bonus! 6th referral = ₦20,000 (20%)
Commission rate for Tier 2: 10% = ₦10,000
Child Commission: ₦8,000
Parent Commission: ₦2,000 to 789012
🏆 PRO STATUS ACHIEVED!
=== Commission Processing Complete ===
```

---

## 5. Database Schemas

### A. Marketer Model (`model/Marketer.js`)

#### NEW FIELDS ADDED:

```javascript
{
  // ... existing fields (firstName, lastName, email, password, etc.)

  marketerId: String,  // 6-digit unique ID

  // TIER SYSTEM
  currentTier: { type: Number, default: 1, min: 1, max: 5 },
  totalDirectReferrals: { type: Number, default: 0 },
  totalChildReferrals: { type: Number, default: 0 },

  // PARENT-CHILD HIERARCHY
  parentMarketer: { type: ObjectId, ref: 'Marketer', default: null },
  childMarketers: [{ type: ObjectId, ref: 'Marketer' }],

  // PRO STATUS
  isPRO: { type: Boolean, default: false },
  proQualifiedAt: { type: Date, default: null },

  // PARTNER LEVEL
  partnerLevel: {
    type: String,
    enum: ['silver', 'gold', 'platinum'],
    default: 'silver'
  },
  partnerLevelUpgradedAt: { type: Date, default: null },

  // MILESTONE BONUSES
  milestoneRewards: [{
    referralNumber: Number,      // e.g., 6, 12, 18, 24, 31
    bonusPercentage: Number,     // e.g., 20, 30, 40, 50
    amount: Number,              // Actual ₦ amount received
    earnedAt: { type: Date, default: Date.now }
  }],

  // REFERRAL TRACKING
  directReferredStudents: [{ type: ObjectId, ref: 'Student' }],
  indirectReferredStudents: [{
    student: { type: ObjectId, ref: 'Student' },
    referredBy: { type: ObjectId, ref: 'Marketer' }  // The child who referred
  }],

  // ENHANCED COMMISSIONS
  commissions: [{
    student: { type: ObjectId, ref: 'Student' },
    amountEarned: Number,
    commissionType: {
      type: String,
      enum: ['direct', 'indirect', 'milestone'],
      default: 'direct'
    },
    tier: Number,                // What tier marketer was at during this commission
    reference: String,           // Payment reference
    paymentDate: { type: Date, default: Date.now }
  }],

  balance: { type: Number, default: 0 },
  // ... other existing fields
}
```

### B. Student Model (`model/Student.js`)

**CHANGES:**
- Removed ₦20,000 bonus system
- No new fields added
- `referrerID` field remains (links to Marketer)

```javascript
{
  firstName: String,
  lastName: String,
  email: String,
  password: String,
  phoneNumber: String,
  location: String,
  userType: { type: String, enum: ['student', 'marketer'] },
  studentId: String,  // Generated after first payment
  image: String,
  referrerID: { type: ObjectId, ref: 'Marketer', default: null },
  balance: Number,
  payments: [{
    courseId: ObjectId,
    courseTitle: String,
    amountPaid: Number,
    amountPayable: Number,
    paymentStatus: { type: String, enum: ['unpaid', 'partial', 'completed'] },
    transactions: [{
      reference: String,
      amount: Number,
      status: String,
      transactionDate: Date
    }]
  }],
  earnings: [{  // No longer used for referral bonus
    amountEarned: Number,
    reference: String,
    paymentDate: Date
  }],
  withdrawalHistory: [],
  bankDetails: {},
  // ... other fields
}
```

### C. Other Models (Unchanged)

- **Admin.js** - Admin accounts (superadmin/admin roles)
- **Course.js** - Course information
- **Withdrawal.js** - Withdrawal requests
- **Notification.js** - In-app notifications

---

## 6. API Endpoints

### Base URLs
- **Production Backend:** `https://api.techx-app.com`
- **Local Backend:** `http://localhost:5000`
- **Local Frontend:** `http://localhost:5173`

### A. Authentication Routes (`/auth`)

```
POST   /auth/signup              - Register student or marketer
POST   /auth/verify-email        - Verify email with OTP
POST   /auth/resend-verification - Resend verification OTP
POST   /auth/login               - User login
POST   /auth/forgot-password     - Request password reset
POST   /auth/verify-otp          - Verify reset OTP
POST   /auth/reset-password      - Reset password
```

**Example: Register Marketer with Parent**
```javascript
POST /auth/signup
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Child",
  "email": "jane@test.com",
  "password": "<your-password>",
  "confirmPassword": "<your-password>",
  "phoneNumber": "1234567890",
  "location": "Lagos",
  "userType": "marketer",
  "referrerID": "789012"  // Parent marketer's ID
}

Response:
{
  "newUser": {
    "_id": "...",
    "marketerId": "123456",
    "parentMarketer": "...",  // Parent's ObjectId
    "currentTier": 1,
    "isPRO": false,
    "partnerLevel": "silver"
  },
  "message": "Account successfully created as a marketer..."
}
```

### B. Student Routes (`/student`)

```
GET    /student              - Get all students (Admin only)
GET    /student/:id          - Get student profile
PATCH  /student/:id/edit-details      - Update profile
PATCH  /student/:id/change-password   - Change password
PATCH  /student/:id/change-avatar     - Upload profile picture
GET    /student/:id/enrolled-course   - Get enrolled courses
```

### C. Marketer Routes (`/marketer`)

```
GET    /marketer             - Get all marketers (Admin only)
GET    /marketer/:id         - Get marketer profile
PATCH  /marketer/:id/edit-details     - Update profile
PATCH  /marketer/:id/change-password  - Change password
GET    /marketer/:id/dashboard        - Get referred students details
```

**Example: Get Marketer Profile**
```javascript
GET /marketer/507f1f77bcf86cd799439011
Authorization: Bearer <token>

Response:
{
  "marketer": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "Jane",
    "lastName": "Marketer",
    "email": "jane@test.com",
    "marketerId": "123456",
    "currentTier": 2,
    "isPRO": true,
    "partnerLevel": "silver",
    "totalDirectReferrals": 8,
    "totalChildReferrals": 2,
    "balance": 45000,
    "parentMarketer": "...",  // ObjectId or null
    "childMarketers": ["...", "..."],  // Array of ObjectIds
    "directReferredStudents": ["...", "...", ...],
    "indirectReferredStudents": [
      {
        "student": "...",
        "referredBy": "..."
      }
    ],
    "milestoneRewards": [
      {
        "referralNumber": 6,
        "bonusPercentage": 20,
        "amount": 20000,
        "earnedAt": "2026-01-08T10:30:00.000Z"
      }
    ],
    "commissions": [
      {
        "student": "...",
        "amountEarned": 8000,
        "commissionType": "direct",
        "tier": 1,
        "reference": "xyz123",
        "paymentDate": "2026-01-08T09:00:00.000Z"
      },
      {
        "student": "...",
        "amountEarned": 2000,
        "commissionType": "indirect",
        "tier": 1,
        "reference": "xyz123",
        "paymentDate": "2026-01-08T09:00:00.000Z"
      }
    ]
  }
}
```

### D. Payment Routes (`/pay`)

```
POST   /pay/initiate-payment   - Initialize Paystack payment
POST   /pay/complete-payment   - Complete partial payment
GET    /pay/verify-payment     - Verify payment status
POST   /pay/webhook            - Paystack webhook (commission processing happens here)
```

**The webhook is where the magic happens!**

### E. Wallet & Withdrawal Routes

```
GET    /wallet/s/:id           - View student wallet
GET    /wallet/m/:id           - View marketer wallet
POST   /wallet/m/:id/set-pin   - Set wallet PIN
PUT    /wallet/m/:id/bank-details  - Save bank details

POST   /withdraw/              - Request withdrawal
POST   /withdraw/verify-token  - Verify withdrawal with PIN
GET    /withdraw/:id/withdrawal-history  - Get withdrawal history
PUT    /withdraw/update-status - Update withdrawal status (Admin)
```

### F. Admin Routes (`/admin`)

```
POST   /admin/signup           - Create SuperAdmin
POST   /admin/create-admin     - Create regular admin (SuperAdmin only)
POST   /admin/login            - Admin login
GET    /admin/verify-email     - Email verification
DELETE /admin/delete-admin/:id - Delete admin (SuperAdmin only)
```

---

## 7. Frontend Applications

### A. Admin Dashboard (`tech-x-admin-dashboard/`)

**Purpose:** For admins to manage the entire platform

**Access:**
- URL: `http://localhost:5173/admin-login`
- Credentials (default):
  - Email: `admin@techx.com`
  - Password: set via `SEED_ADMIN_PASSWORD` (see `techxapi/.env.example`)

**Key Pages:**

1. **Home (`/`)** - Dashboard overview
2. **Students (`/student`)** - View all students
3. **Add Student (`/add-student`)** - Register new student
   - ✅ **Has referral code field** (line 138-141)
4. **Affiliates (`/affiliate`)** - View all marketers
   - ✅ **Shows NEW tier system data:**
     - Marketer ID
     - Current Tier (1-5)
     - Partner Level (Silver/Gold/Platinum)
     - Direct Referrals count
     - Child Referrals count
     - PRO Status badge
5. **Add Affiliate (`/add-affiliate`)** - Register new marketer
   - ✅ **Has referral code field** for parent marketer (line 17, 63)
6. **Courses (`/course`)** - Manage courses
7. **Student Payments (`/student-payment`)** - Student withdrawal requests
8. **Affiliate Payments (`/affiliate-payment`)** - Marketer withdrawal requests
9. **Admins (`/admin`)** - Manage other admins

**How to Run:**
```bash
cd tech-x-admin-dashboard
npm install
npm run dev
```

### B. Student Public App (`techx2/techx/frontend/`)

**Purpose:** For students to self-register and view courses

**Access:**
- URL: `http://localhost:5174/` (different port)

**Key Pages:**

1. **Landing Page (`/`)** - Public homepage
2. **Signup with Referral (`/signup/:refCode`)**
   - Referral code passed in URL
   - ✅ **Has referral code field** (line 309-316 in LoginSignupPage.jsx)
   - Auto-fills referral code from URL parameter
3. **Admin Dashboard (`/admin`)** - Basic admin view

**Features:**
- Students can register with marketer referral code
- Public course browsing
- Student login/signup

**How to Run:**
```bash
cd techx2/techx/frontend
npm install
npm run dev
```

### C. Marketer/Affiliate App - ❌ DOES NOT EXIST

**Status:** Not built yet

**What it should have:**
- Marketer login
- Dashboard showing tier, PRO status, referrals, earnings
- Referral link/code sharing
- Commission history
- Withdrawal requests
- Profile management

---

## 8. What's Implemented

### ✅ Backend (Fully Implemented)

1. **Tier System**
   - Auto-calculation based on referral count
   - 5 tiers with different commission rates (8%, 10%, 12%, 15%)
   - Stored in `Marketer.currentTier`

2. **Multi-Level Marketing**
   - Parent-child marketer relationships
   - Commission splitting (child gets more, parent gets smaller cut)
   - Indirect referral tracking

3. **PRO Status**
   - Auto-qualification when 3 direct + 2 child referrals achieved
   - Required for milestone bonuses

4. **Milestone Bonuses**
   - One-time bonuses at 6th, 12th, 18th, 24th, 31st+ referrals
   - Only paid if marketer has PRO status
   - Tracked in `milestoneRewards` array

5. **Partner Levels**
   - Auto-upgrade to Gold (31 refs) and Platinum (62 refs)
   - Stored in `Marketer.partnerLevel`

6. **Commission Processing**
   - Full tier-based commission calculation
   - Parent-child split logic
   - Milestone bonus detection and payment
   - Detailed console logging

7. **Registration**
   - Marketer can register with parent marketer ID
   - Student can register with marketer ID
   - Parent-child relationships automatically created

### ✅ Frontend (Partially Implemented)

1. **Admin Dashboard**
   - ✅ Shows tier system data in affiliate list
   - ✅ Referral code field in Add Student form
   - ✅ Referral code field in Add Affiliate form
   - ✅ Detailed marketer profile view with tier/PRO info

2. **Student App**
   - ✅ Referral code in signup URL
   - ✅ Referral code input field in form

### ✅ Helper Functions (`utils/referralHelper.js`)

All 8 helper functions implemented and working:
```javascript
- calculateTier(totalReferrals)
- getCommissionRate(tier)
- checkMilestone(referralNumber)
- calculateMilestoneBonus(coursePrice, bonusPercentage)
- checkPROEligibility(directReferrals, childReferrals)
- getParentChildSplit(tier, totalCommission)
- getPartnerLevel(totalReferrals)
- getMonthlyTarget(tier)
```

---

## 9. What's Missing

### ❌ Marketer/Affiliate App

**Status:** Does not exist

**Needed Features:**
1. Login page for marketers
2. Dashboard showing:
   - Current tier
   - Partner level
   - PRO status progress
   - Total direct referrals
   - Total child referrals
   - Wallet balance
   - Referral link/ID to share
3. Referrals page listing:
   - Direct student referrals
   - Child marketers recruited
   - Indirect students (from children)
4. Earnings page showing:
   - All commissions (direct, indirect, milestone)
   - Commission history with breakdown
   - Total earnings by type
5. Withdrawal page
   - Request withdrawals
   - View withdrawal history
6. Profile page
   - Edit profile
   - Change password
   - Manage bank details

### ❌ Additional Features

1. **Search & Filters**
   - Filter marketers by tier
   - Filter by partner level
   - Search by marketer ID

2. **Analytics Dashboard**
   - Total marketers by tier
   - PRO status distribution
   - Average commissions per tier
   - Top performing marketers

3. **Notifications**
   - Socket.IO initialized but not fully connected
   - Frontend doesn't display notifications

4. **Email Templates**
   - Commission earned notification
   - Tier upgrade notification
   - PRO status achieved notification
   - Partner level upgrade notification

5. **Testing**
   - No unit tests
   - No integration tests

6. **Documentation**
   - No API documentation (Swagger)

---

## 10. How to Run the Project

### Prerequisites
- Node.js v16+ installed
- MongoDB running (local or Atlas)
- Paystack account (for payments)
- Cloudinary account (for images)

### A. Backend Setup

1. **Navigate to backend folder:**
```bash
cd /home/anointed/Desktop/TechX\ Page\ Innovatons/techxapi
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```env
MONGO_URI=mongodb://localhost:27017/techx
PORT=5000
JWT_SECRET=your-secret-key-here
HOST=smtp.gmail.com
EMAIL=your-email@gmail.com
PASSWORD=your-app-password
PAYSTACK_SECRET_KEY=sk_test_your_paystack_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

4. **Start backend:**
```bash
node app.js
```

Server runs on: `http://localhost:5000`

### B. Admin Dashboard Setup

1. **Navigate to frontend folder:**
```bash
cd /home/anointed/Desktop/TechX\ Page\ Innovatons/tech-x-admin-dashboard
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

Dashboard runs on: `http://localhost:5173`

4. **Login:**
- URL: `http://localhost:5173/admin-login`
- Email: `admin@techx.com`
- Password: set via `SEED_ADMIN_PASSWORD` (see `techxapi/.env.example`)

### C. Student App Setup (Optional)

1. **Navigate to student app:**
```bash
cd /home/anointed/Desktop/techx2/techx/frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

App runs on: `http://localhost:5174/`

---

## 11. Testing Guide

### Test Scenario 1: Marketer Registration with Parent

1. **Register Parent Marketer A:**
```bash
POST http://localhost:5000/auth/signup
{
  "firstName": "Alice",
  "lastName": "Parent",
  "email": "alice@test.com",
  "password": "<your-password>",
  "confirmPassword": "<your-password>",
  "phoneNumber": "1234567890",
  "location": "Lagos",
  "userType": "marketer"
}
```
- Note the `marketerId` returned (e.g., "123456")

2. **Register Child Marketer B:**
```bash
POST http://localhost:5000/auth/signup
{
  "firstName": "Bob",
  "lastName": "Child",
  "email": "bob@test.com",
  "password": "<your-password>",
  "confirmPassword": "<your-password>",
  "phoneNumber": "0987654321",
  "location": "Abuja",
  "userType": "marketer",
  "referrerID": "123456"  // Alice's marketerId
}
```
- Check console: Should see "Updated parent marketer..."

3. **Verify in database:**
```javascript
// Alice (parent) should have:
{
  childMarketers: [Bob's ObjectId],
  totalChildReferrals: 1
}

// Bob (child) should have:
{
  parentMarketer: Alice's ObjectId
}
```

### Test Scenario 2: Student Registration & First Payment

1. **Register 3 students with Marketer A:**
```bash
POST http://localhost:5000/auth/signup
{
  "firstName": "Student1",
  "lastName": "Test",
  "email": "student1@test.com",
  "password": "<your-password>",
  "confirmPassword": "<your-password>",
  "phoneNumber": "1111111111",
  "location": "Lagos",
  "userType": "student",
  "referrerID": "123456"  // Marketer A's ID
}
```
Repeat 2 more times with different emails.

2. **Verify students linked:**
- Check Marketer A's `referredStudents` array
- Should have 3 student ObjectIds

3. **Create a course** (via admin dashboard or API):
```bash
POST http://localhost:5000/course/upload-course
Authorization: Bearer <admin-token>
{
  "title": "Web Development Bootcamp",
  "description": "Learn full-stack development",
  "price": 100000,
  "duration": "12 weeks"
}
```

4. **Make payment as Student1:**
```bash
POST http://localhost:5000/pay/initiate-payment
Authorization: Bearer <student1-token>
{
  "courseId": "<course-id>",
  "paymentStructure": "full",
  "learningMode": "onsite"
}
```
- Complete payment via Paystack
- Webhook will trigger commission processing

5. **Check console logs:**
```
=== Processing Commission for Marketer 123456 ===
Added student to direct referrals. Total: 1
Commission rate for Tier 1: 8% = ₦8,000
Full Commission (No Parent): ₦8,000
=== Commission Processing Complete ===
```

6. **Check Marketer A's balance:**
```bash
GET http://localhost:5000/marketer/<marketer-a-id>
```
- `balance` should be 8000
- `totalDirectReferrals` should be 1
- `commissions` array should have 1 entry

### Test Scenario 3: Reaching Tier 2

1. **Register 6 more students with Marketer A**
2. **Each student makes payment**
3. **On 7th payment, check console:**
```
=== Processing Commission for Marketer 123456 ===
Added student to direct referrals. Total: 7
🎉 Tier upgraded from 1 to 2!
Commission rate for Tier 2: 10% = ₦10,000
Full Commission (No Parent): ₦10,000
=== Commission Processing Complete ===
```
4. **Verify:**
- `currentTier` = 2
- Commission rate changed from 8% to 10%

### Test Scenario 4: Achieving PRO Status

1. **Register 2 child marketers under Marketer A** (total: Bob + 2 new = 3)
2. **Have 3 students pay** (should already have from previous test)
3. **Check console on next payment:**
```
🏆 PRO STATUS ACHIEVED!
```
4. **Verify:**
- `isPRO` = true
- `proQualifiedAt` = current date

### Test Scenario 5: Milestone Bonus (6th Referral)

**Prerequisites:** Marketer must have PRO status

1. **Ensure Marketer A has:**
   - PRO status = true
   - 5 direct referrals already paid

2. **6th student makes payment:**
```
=== Processing Commission for Marketer 123456 ===
Added student to direct referrals. Total: 6
💰 Milestone Bonus! 6th referral = ₦20,000 (20%)
Commission rate for Tier 2: 10% = ₦10,000
Full Commission (No Parent): ₦10,000
=== Commission Processing Complete ===
```

3. **Verify:**
- `balance` increased by ₦30,000 (₦10,000 commission + ₦20,000 milestone)
- `milestoneRewards` array has entry:
```javascript
{
  referralNumber: 6,
  bonusPercentage: 20,
  amount: 20000,
  earnedAt: "2026-01-08T..."
}
```
- `commissions` array has 2 entries (one 'direct', one 'milestone')

### Test Scenario 6: Parent-Child Commission Split

1. **Child Marketer B registers a student:**
```bash
POST http://localhost:5000/auth/signup
{
  ...,
  "userType": "student",
  "referrerID": "789012"  // Bob (child marketer) ID
}
```

2. **Student makes payment of ₦100,000**

3. **Check console:**
```
=== Processing Commission for Marketer 789012 ===
Commission rate for Tier 1: 8% = ₦8,000
Child Commission: ₦6,000
Parent Commission: ₦2,000 to 123456
=== Commission Processing Complete ===
```

4. **Verify:**
- Bob (child): Balance increased by ₦6,000
- Alice (parent): Balance increased by ₦2,000
- Alice's `indirectReferredStudents` has new entry

### Test Scenario 7: Partner Level Upgrade

1. **Have Marketer A reach 31 direct referrals**
2. **On 31st payment, check console:**
```
🥇 Partner Level Upgraded: silver → GOLD
```
3. **Verify:**
- `partnerLevel` = 'gold'
- `partnerLevelUpgradedAt` = current date

### Test Scenario 8: Admin Dashboard View

1. **Login to admin dashboard:**
   - `http://localhost:5173/admin-login`

2. **Go to Affiliates page:**
   - Click "Affiliates" in sidebar

3. **Verify table shows:**
   - Marketer ID
   - Tier badge (Tier 1, Tier 2, etc.)
   - Partner Level badge (SILVER, GOLD, PLATINUM)
   - Direct Refs count
   - Child Refs count
   - PRO Status checkmark

4. **Click on a marketer:**
   - Right panel shows detailed stats
   - All tier system info visible

---

## 12. Next Steps

### Priority 1: Build Marketer/Affiliate App

**Required Pages:**
1. Login/Signup
2. Dashboard (tier, PRO status, earnings)
3. Referrals (list of students & child marketers)
4. Earnings (commission history)
5. Withdrawal
6. Profile

**Tech Stack Suggestion:**
- React + Vite (same as admin dashboard)
- React Router DOM
- Tailwind CSS
- Axios for API calls

**Folder Structure:**
```
marketer-app/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Referrals.jsx
│   │   ├── Earnings.jsx
│   │   ├── Withdrawal.jsx
│   │   └── Profile.jsx
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── TierBadge.jsx
│   │   ├── PartnerLevelBadge.jsx
│   │   └── ReferralLink.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

### Priority 2: Fix Socket.IO Real-Time Notifications

**Issue:** Socket.IO initialized but `global.io` never set

**Fix in `techxapi/app.js`:**
```javascript
const io = require("socket.io")(server, {
  cors: {
    origin: process.env.FRONTEND_URL,
    credentials: true,
  },
});

// Set global.io
global.io = io;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
```

### Priority 3: Security Improvements

1. **Hash Wallet PINs:**
```javascript
// In walletController.js
const hashedPin = await bcrypt.hash(uniquePin, 10);
```

2. **Add Rate Limiting:**
```bash
npm install express-rate-limit
```
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/auth/', limiter);
```

3. **Use httpOnly Cookies for Tokens:**
```javascript
res.cookie('token', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict'
});
```

### Priority 4: Add Email Notifications

**Trigger emails on:**
- Tier upgrade
- PRO status achieved
- Partner level upgrade
- Milestone bonus received
- Commission earned

### Priority 5: Analytics & Reporting

**Admin Dashboard:**
- Total marketers by tier
- PRO status distribution
- Top earners
- Commission breakdown by type
- Referral conversion rates

**Marketer Dashboard:**
- Earnings chart (daily/weekly/monthly)
- Referral growth chart
- Progress to next tier
- Progress to PRO status
- Progress to next partner level

### Priority 6: Testing

1. **Unit Tests:**
   - Test all helper functions
   - Test commission calculations

2. **Integration Tests:**
   - Test payment flow
   - Test tier upgrades
   - Test milestone detection

3. **E2E Tests:**
   - Test full registration flow
   - Test payment to commission flow

### Priority 7: API Documentation

Create Swagger/OpenAPI documentation:
```bash
npm install swagger-ui-express swagger-jsdoc
```

---

## 📞 Support & Contact

For questions or issues:
- Email: support@techx.com
- Documentation: This file

---

## 🔄 Version History

**v2.0** (January 8, 2026)
- Implemented tier-based referral system
- Added multi-level marketing (parent-child)
- Added PRO status system
- Added milestone bonuses
- Added partner levels (Silver/Gold/Platinum)
- Updated admin dashboard to show tier info
- Removed ₦20,000 student bonus

**v1.0** (Previous)
- Basic referral system (flat 15% commission)
- ₦20,000 student bonus
- Simple admin dashboard
- Basic student/marketer management

---

## 📝 Notes

- All monetary values in Nigerian Naira (₦)
- Marketer IDs are 6-digit numbers
- Student IDs are also 6-digit numbers (generated on first payment)
- Tier upgrades are automatic
- Partner level upgrades are automatic
- PRO status is automatically granted when conditions met
- Milestone bonuses require PRO status
- Parent-child commission split is mandatory (if parent exists)

---

**End of Documentation**

*Last updated: January 8, 2026*
