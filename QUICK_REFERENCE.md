# TechX Quick Reference Guide

## 🚀 Quick Start Commands

### Start Backend
```bash
cd techxapi
node app.js
```
**Runs on:** http://localhost:5000

### Start Admin Dashboard
```bash
cd tech-x-admin-dashboard
npm run dev
```
**Runs on:** http://localhost:5173

**Login:**
- Email: `admin@techx.com`
- Password: set via `SEED_ADMIN_PASSWORD` in `techxapi/.env.example`

### Start Student App (Optional)
```bash
cd ../techx2/techx/frontend
npm run dev
```
**Runs on:** http://localhost:5174

---

## 📊 Tier System Cheat Sheet

| Tier | Referrals | Commission | Milestone |
|------|-----------|------------|-----------|
| 1 | 1-5 | 8% | 6th @ 20% |
| 2 | 7-11 | 10% | 12th @ 30% |
| 3 | 13-17 | 12% | 18th @ 40% |
| 4 | 18-23 | 15% | 24th @ 50% |
| 5 | 25+ | 15% | 31st+ @ 50% |

**PRO Status:** 3 direct students + 2 child marketers
**Partner Levels:**
- Silver: 1-30 refs
- Gold: 31-61 refs (Shareholder)
- Platinum: 62+ refs (Shareholder)

---

## 🔑 Key Files Changed

### Backend
- ✅ `model/Marketer.js` - Added tier fields
- ✅ `utils/referralHelper.js` - NEW file with 8 helper functions
- ✅ `controllers/paymentController.js` - Rewrote `updateMarketerBalance()`
- ✅ `controllers/authController.js` - Added parent-child marketer logic

### Frontend
- ✅ `src/pages/Affiliate.jsx` - Updated table & detail view with tier info

---

## 📍 Where Things Are

### Student Registration with Referral Code
1. **Admin Dashboard:** `/add-student` page (line 138-141 of `AddStudent.jsx`)
2. **Student App:** `/signup/:refCode` route (line 309-316 of `LoginSignupPage.jsx`)

### Marketer Registration with Parent ID
1. **Admin Dashboard:** `/add-affiliate` page (line 17, 63 of `AddAffiliate.jsx`)
2. **Backend:** `authController.js` lines 143-156

### Commission Processing
- **File:** `paymentController.js`
- **Function:** `updateMarketerBalance()` (lines 27-190)
- **Triggered by:** Paystack webhook on successful payment

### Tier Calculation
- **File:** `utils/referralHelper.js`
- **Functions:** All 8 helper functions

---

## 🧪 Quick Test

### Test Commission Processing

1. **Register Marketer:**
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "Marketer",
    "email": "test@test.com",
    "password": "<your-password>",
    "confirmPassword": "<your-password>",
    "phoneNumber": "1234567890",
    "location": "Lagos",
    "userType": "marketer"
  }'
```
**Save the marketerId returned!**

2. **Register Student:**
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "Student",
    "email": "student@test.com",
    "password": "<your-password>",
    "confirmPassword": "<your-password>",
    "phoneNumber": "0987654321",
    "location": "Abuja",
    "userType": "student",
    "referrerID": "MARKETER_ID_HERE"
  }'
```

3. **Make Payment via Admin Dashboard or Paystack**

4. **Check Console Logs:**
```
=== Processing Commission for Marketer XXXXXX ===
Added student to direct referrals. Total: 1
Commission rate for Tier 1: 8% = ₦8,000
Full Commission (No Parent): ₦8,000
=== Commission Processing Complete ===
```

---

## 🎯 What's Working vs What's Not

### ✅ Working
- Tier system
- Multi-level marketing
- PRO status
- Milestone bonuses
- Partner levels
- Commission calculations
- Parent-child splits
- Admin dashboard tier display
- Student & marketer registration with referrals

### ❌ Not Working / Missing
- Affiliate/Marketer dashboard app (doesn't exist)
- Socket.IO real-time notifications (initialized but not connected)
- Email notifications for tier upgrades
- Analytics dashboard
- Tests

---

## 🆘 Common Issues

### Issue: Commission not calculating
**Check:**
1. Student has `referrerID` set?
2. Payment webhook received?
3. Console logs in terminal?

### Issue: Tier not upgrading
**Check:**
1. `totalDirectReferrals` count
2. First payment or subsequent?
3. Console logs for "Tier upgraded"

### Issue: Milestone bonus not paid
**Check:**
1. Marketer has PRO status? (`isPRO: true`)
2. Is this a milestone referral? (6, 12, 18, 24, 31+)
3. Console logs for "Milestone Bonus!"

### Issue: PRO status not granted
**Check:**
1. `totalDirectReferrals >= 3`?
2. `childMarketers.length >= 2`?
3. Console logs for "PRO STATUS ACHIEVED"

---

## 📱 API Quick Reference

### Register with Referral
```javascript
POST /auth/signup
{
  "userType": "student",  // or "marketer"
  "referrerID": "123456",  // Marketer's 6-digit ID
  // ... other fields
}
```

### Get Marketer Profile
```javascript
GET /marketer/:id
Authorization: Bearer <token>

// Returns tier, PRO status, referrals, commissions, etc.
```

### Get All Marketers (Admin)
```javascript
GET /marketer
Authorization: Bearer <admin-token>

// Returns all marketers with tier info
```

---

## 🔐 Environment Variables Needed

```env
MONGO_URI=mongodb://localhost:27017/techx
PORT=5000
JWT_SECRET=your-secret-here
HOST=smtp.gmail.com
EMAIL=your-email@gmail.com
PASSWORD=your-app-password
PAYSTACK_SECRET_KEY=sk_test_xxxxx
CLOUDINARY_CLOUD_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx
FRONTEND_URL=http://localhost:5173
```

---

## 📈 Monitoring Commission Processing

**Watch the backend console for:**
- `=== Processing Commission for Marketer XXXXXX ===`
- `Added student to direct referrals. Total: X`
- `🎉 Tier upgraded from X to Y!`
- `💰 Milestone Bonus! Xth referral = ₦X (X%)`
- `Commission rate for Tier X: X% = ₦X`
- `Child Commission: ₦X` (if parent exists)
- `Parent Commission: ₦X to XXXXXX` (if parent exists)
- `🏆 PRO STATUS ACHIEVED!`
- `🥇 Partner Level Upgraded: X → Y`
- `=== Commission Processing Complete ===`

---

## 🎨 Badges in Admin Dashboard

### Tier Badge CSS Classes
```css
.tier-badge { /* Base styles */ }
.tier-1 { background-color: #007bff; }
.tier-2 { background-color: #28a745; }
.tier-3 { background-color: #ffc107; }
.tier-4 { background-color: #fd7e14; }
.tier-5 { background-color: #dc3545; }
```

### Partner Level Badge CSS Classes
```css
.partner-badge { /* Base styles */ }
.partner-silver { background-color: #9ca3af; }
.partner-gold { background-color: #fbbf24; }
.partner-platinum { background-color: #e5e7eb; }
```

---

## 📞 Need Help?

1. **Read full documentation:** `TECHX_PROJECT_DOCUMENTATION.md`
2. **Check console logs** in terminal
3. **Check browser console** for frontend errors
4. **Verify database** using MongoDB Compass
5. **Test API endpoints** using Postman

---

*Last updated: January 8, 2026*
