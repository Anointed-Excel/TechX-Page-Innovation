# TechX Educational Platform

**Version 2.0.0** - Multi-Level Referral System
**Last Updated:** January 8, 2026

---

## 🚀 Quick Start

### Start the Backend
```bash
cd techxapi
node app.js
```
**Runs on:** http://localhost:5000

### Start the Admin Dashboard
```bash
cd tech-x-admin-dashboard
npm run dev
```
**Runs on:** http://localhost:5173
**Login:** admin@techx.com, password set via `SEED_ADMIN_PASSWORD` (see `techxapi/.env.example`)

---

## 📖 Documentation

We have comprehensive documentation to help you get started:

### 1. [TECHX_PROJECT_DOCUMENTATION.md](./TECHX_PROJECT_DOCUMENTATION.md)
**Complete system documentation** (~500 lines)
- Full project overview
- Architecture details
- Referral system explained
- Database schemas
- API endpoints
- Testing guide
- Everything you need to know

👉 **Start here if you're new to the project!**

### 2. [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
**Quick reference guide** for developers
- Quick start commands
- Tier system cheat sheet
- Key files locations
- Common issues and solutions
- API quick reference

👉 **Use this for day-to-day development!**

### 3. [TODO.md](./TODO.md)
**Complete task list** for future development
- Critical tasks (must do now)
- High priority tasks
- Medium/low priority tasks
- Bug fixes needed
- Refactoring needed

👉 **Check this to know what to work on next!**

### 4. [CHANGELOG.md](./CHANGELOG.md)
**Version history** and changes
- What's new in v2.0.0
- What changed
- What was removed
- Breaking changes

👉 **Read this to understand what changed!**

---

## 🎯 What is TechX?

TechX is an educational platform with a sophisticated **multi-level marketing (MLM) referral system**.

### Key Features

- **5-Tier Commission System** (8% → 15%)
- **Multi-Level Marketing** (parent-child hierarchy)
- **PRO Status** (requires 3 students + 2 child marketers)
- **Milestone Bonuses** (20%, 30%, 40%, 50%)
- **Partner Levels** (Silver, Gold, Platinum)
- **Digital Wallet** with withdrawals
- **Paystack Integration** for payments
- **Real-time Notifications** (Socket.IO)

---

## 📊 Referral System Overview

### Tiers

| Tier | Referrals | Commission |
|------|-----------|------------|
| 1 | 1-5 | 8% |
| 2 | 7-11 | 10% |
| 3 | 13-17 | 12% |
| 4 | 18-23 | 15% |
| 5 | 25+ | 15% |

### Milestone Bonuses (PRO Only)

- **6th referral:** 20% bonus
- **12th referral:** 30% bonus
- **18th referral:** 40% bonus
- **24th referral:** 50% bonus
- **31st+ referrals:** 50% bonus each

### Partner Levels

- **Silver:** 1-30 referrals
- **Gold:** 31-61 referrals (Shareholder)
- **Platinum:** 62+ referrals (Shareholder)

---

## 📁 Project Structure

```
TechX Page Innovatons/
├── techxapi/                    # Backend API
│   ├── model/                   # MongoDB schemas
│   ├── controllers/             # Business logic
│   ├── routes/                  # API routes
│   ├── utils/                   # Helper functions
│   │   └── referralHelper.js    # ⭐ NEW: Tier calculations
│   └── app.js                   # Main server
│
├── tech-x-admin-dashboard/      # Admin Dashboard
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Affiliate.jsx    # ⭐ UPDATED: Shows tier info
│   │   │   ├── AddStudent.jsx   # Has referral code field
│   │   │   └── AddAffiliate.jsx # Has referral code field
│   │   └── components/
│   └── package.json
│
├── TECHX_PROJECT_DOCUMENTATION.md  # Complete docs
├── QUICK_REFERENCE.md              # Quick reference
├── TODO.md                         # Task list
├── CHANGELOG.md                    # Version history
└── README.md                       # This file
```

---

## 🔧 Technology Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Paystack Payments
- Socket.IO
- Cloudinary (images)
- Nodemailer (emails)

**Frontend:**
- React 19 + Vite
- Tailwind CSS
- React Router DOM
- Chart.js
- React Icons

---

## ✅ What's Implemented

- ✅ Tier-based commission system
- ✅ Multi-level marketing (parent-child)
- ✅ PRO status qualification
- ✅ Milestone bonuses
- ✅ Partner levels (Silver/Gold/Platinum)
- ✅ Auto tier upgrades
- ✅ Commission splitting
- ✅ Admin dashboard with tier display
- ✅ Student registration with referral code
- ✅ Marketer registration with parent ID

---

## ❌ What's Missing

- ❌ **Marketer/Affiliate App** (doesn't exist yet - top priority!)
- ❌ Socket.IO real-time notifications (initialized but not connected)
- ❌ Email notifications for upgrades
- ❌ Analytics dashboard
- ❌ Automated tests

See [TODO.md](./TODO.md) for complete list.

---

## 🧪 Quick Test

### 1. Register a Marketer
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Marketer",
    "email": "jane@test.com",
    "password": "<your-password>",
    "confirmPassword": "<your-password>",
    "phoneNumber": "1234567890",
    "location": "Lagos",
    "userType": "marketer"
  }'
```

### 2. Register a Student with Referral
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Student",
    "email": "john@test.com",
    "password": "<your-password>",
    "confirmPassword": "<your-password>",
    "phoneNumber": "0987654321",
    "location": "Abuja",
    "userType": "student",
    "referrerID": "MARKETER_ID_HERE"
  }'
```

### 3. Make Payment & Check Console
Watch the backend console for commission processing logs:
```
=== Processing Commission for Marketer XXXXXX ===
Added student to direct referrals. Total: 1
Commission rate for Tier 1: 8% = ₦8,000
=== Commission Processing Complete ===
```

---

## 📞 Support

**Questions?** Check the documentation:
1. [Full Documentation](./TECHX_PROJECT_DOCUMENTATION.md) - Start here
2. [Quick Reference](./QUICK_REFERENCE.md) - For quick lookups
3. [TODO List](./TODO.md) - What needs to be done
4. [Changelog](./CHANGELOG.md) - What changed

**Issues?**
- Check console logs (backend and frontend)
- Verify .env configuration
- Check MongoDB connection
- Review TODO.md for known issues

---

## 🔐 Environment Variables

Create `.env` file in `techxapi/`:

```env
MONGO_URI=mongodb://localhost:27017/techx
PORT=5000
JWT_SECRET=your-secret-key-here
HOST=smtp.gmail.com
EMAIL=your-email@gmail.com
PASSWORD=your-app-password
PAYSTACK_SECRET_KEY=sk_test_your_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

---

## 🎯 Next Steps

### Immediate (This Week)
1. **Build Marketer Dashboard App** ⭐⭐⭐
   - Login page
   - Dashboard with tier/PRO status
   - Referral tracking
   - Commission history
   - Withdrawal requests

2. **Fix Socket.IO Notifications**
3. **Add Security Improvements**

See [TODO.md](./TODO.md) for detailed roadmap.

---

## 📊 Version History

- **v2.0.0** (Jan 8, 2026) - Multi-level referral system
- **v1.0.0** (2025) - Initial release

See [CHANGELOG.md](./CHANGELOG.md) for details.

---

## 📝 License

Proprietary - Page Innovations

---

## 👥 Team

- **Development:** Page Innovations Team
- **AI Assistant:** Claude Sonnet 4.5

---

**🚀 Ready to start?**

1. Read [TECHX_PROJECT_DOCUMENTATION.md](./TECHX_PROJECT_DOCUMENTATION.md)
2. Start the servers (see Quick Start above)
3. Check [TODO.md](./TODO.md) for what to work on
4. Use [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) while coding

**Happy coding! 🎉**
