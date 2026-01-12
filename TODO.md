# TechX TODO List

**Last Updated:** January 8, 2026

---

## 🚨 CRITICAL (Must Do Now)

### 1. Build Marketer/Affiliate App ⭐⭐⭐
**Priority:** HIGHEST
**Status:** Not Started
**Estimated Time:** 2-3 days

**Requirements:**
- [ ] Create new React app in project folder
- [ ] Implement pages:
  - [ ] Login/Signup page
  - [ ] Dashboard (show tier, PRO status, earnings, referral link)
  - [ ] Referrals page (list students & child marketers)
  - [ ] Earnings page (commission history breakdown)
  - [ ] Withdrawal page (request withdrawals)
  - [ ] Profile page (edit details, bank info)
- [ ] Integrate with existing backend API
- [ ] Add referral link generator/copier
- [ ] Show progress bars (to next tier, to PRO status)

**Files to create:**
```
marketer-dashboard/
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
│   │   ├── ProgressBar.jsx
│   │   └── ReferralLink.jsx
│   └── App.jsx
└── package.json
```

---

## 🔴 HIGH PRIORITY

### 2. Fix Socket.IO Real-Time Notifications
**Priority:** HIGH
**Status:** Not Working
**Estimated Time:** 1-2 hours

**Issue:** Socket.IO initialized but `global.io` never set

**Fix:**
- [ ] Update `techxapi/app.js` line ~50:
```javascript
const io = require("socket.io")(server, {
  cors: {
    origin: process.env.FRONTEND_URL,
    credentials: true,
  },
});

// Add this line:
global.io = io;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
```

- [ ] Test real-time notifications
- [ ] Add frontend Socket.IO client to admin dashboard
- [ ] Add frontend Socket.IO client to marketer app

### 3. Security Improvements
**Priority:** HIGH
**Status:** Not Done
**Estimated Time:** 2-3 hours

#### A. Hash Wallet PINs
**Current:** Stored as plaintext
**Fix:**
- [ ] Update `walletController.js` - hash PINs with bcrypt before saving
- [ ] Update PIN verification to use bcrypt.compare()

#### B. Add Rate Limiting
- [ ] Install: `npm install express-rate-limit`
- [ ] Add to routes:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use('/auth/', limiter);
app.use('/pay/', limiter);
```

#### C. Move Frontend Tokens to httpOnly Cookies
**Current:** sessionStorage (vulnerable to XSS)
**Fix:**
- [ ] Update authController to set httpOnly cookie
- [ ] Update frontend to not store token
- [ ] Update axios config to send credentials

#### D. Increase OTP Security
**Current:** 4-digit OTPs
**Fix:**
- [ ] Change to 6-digit OTPs
- [ ] Reduce OTP expiry to 5 minutes
- [ ] Add attempt limiting (max 3 tries)

---

## 🟡 MEDIUM PRIORITY

### 4. Email Notification System
**Priority:** MEDIUM
**Status:** Not Implemented
**Estimated Time:** 4-5 hours

**Create email templates for:**
- [ ] Tier upgrade notification
- [ ] PRO status achieved
- [ ] Partner level upgrade (Gold/Platinum)
- [ ] Milestone bonus received
- [ ] Commission earned (weekly digest)
- [ ] Withdrawal approved/rejected

**Implementation:**
- [ ] Create `/utils/emailTemplates.js`
- [ ] Add function to send tier upgrade email
- [ ] Add function to send PRO status email
- [ ] Add function to send partner level email
- [ ] Call these functions in `paymentController.js`

### 5. Analytics Dashboard (Admin)
**Priority:** MEDIUM
**Status:** Not Implemented
**Estimated Time:** 1 day

**Add to admin dashboard:**
- [ ] Total marketers by tier (pie chart)
- [ ] PRO status distribution
- [ ] Partner level distribution
- [ ] Top 10 earning marketers (table)
- [ ] Commission breakdown by type (chart)
- [ ] Referral conversion rates
- [ ] Monthly growth trends

**New API endpoints needed:**
```
GET /admin/analytics/marketers-by-tier
GET /admin/analytics/top-earners
GET /admin/analytics/commission-breakdown
GET /admin/analytics/growth-trends
```

### 6. Improve Student/Marketer Search & Filters
**Priority:** MEDIUM
**Status:** Basic search only
**Estimated Time:** 3-4 hours

**Admin Dashboard:**
- [ ] Filter marketers by tier (dropdown)
- [ ] Filter by partner level
- [ ] Filter by PRO status
- [ ] Search by marketer ID
- [ ] Filter by commission range
- [ ] Sort by earnings (high to low)

**Backend:**
- [ ] Update `/marketer` route to accept query params
- [ ] Add filtering logic in controller

### 7. Marketer Dashboard Analytics
**Priority:** MEDIUM
**Status:** Not Implemented
**Estimated Time:** 1 day

**Add to marketer app:**
- [ ] Earnings chart (daily/weekly/monthly)
- [ ] Referral growth chart over time
- [ ] Progress to next tier (visual progress bar)
- [ ] Progress to PRO status (visual checklist)
- [ ] Progress to next partner level
- [ ] Comparison to average marketer earnings

---

## 🟢 LOW PRIORITY (Nice to Have)

### 8. API Documentation
**Priority:** LOW
**Status:** None
**Estimated Time:** 1 day

- [ ] Install Swagger: `npm install swagger-ui-express swagger-jsdoc`
- [ ] Add JSDoc comments to all routes
- [ ] Generate Swagger docs
- [ ] Host at `/api-docs`

### 9. Automated Testing
**Priority:** LOW
**Status:** None
**Estimated Time:** 2-3 days

#### Unit Tests
- [ ] Test all helper functions in `referralHelper.js`
- [ ] Test commission calculation logic
- [ ] Test tier upgrade logic
- [ ] Test PRO status qualification

#### Integration Tests
- [ ] Test payment webhook flow
- [ ] Test marketer registration with parent
- [ ] Test student registration with referrer

#### E2E Tests
- [ ] Test full registration → payment → commission flow
- [ ] Test tier upgrade scenario
- [ ] Test milestone bonus scenario

**Tools:** Jest, Supertest, MongoDB Memory Server

### 10. Pagination
**Priority:** LOW
**Status:** Not Implemented
**Estimated Time:** 2-3 hours

**Add pagination to:**
- [ ] GET /student (admin)
- [ ] GET /marketer (admin)
- [ ] GET /course
- [ ] Commission history
- [ ] Withdrawal history

**Format:**
```
GET /marketer?page=1&limit=20
```

### 11. Export Features
**Priority:** LOW
**Status:** CSV only
**Estimated Time:** 2-3 hours

**Add export options:**
- [ ] Export commission history (CSV, PDF)
- [ ] Export referral list (CSV)
- [ ] Export earnings report (PDF)
- [ ] Export withdrawal history (CSV)

### 12. Mobile Responsiveness
**Priority:** LOW
**Status:** Partially responsive
**Estimated Time:** 1 day

**Test and fix:**
- [ ] Admin dashboard on mobile
- [ ] Student app on mobile
- [ ] Marketer app on mobile (when built)

### 13. Multi-Language Support
**Priority:** LOW
**Status:** English only
**Estimated Time:** 2 days

**Add support for:**
- [ ] English (default)
- [ ] Yoruba
- [ ] Igbo
- [ ] Hausa

**Implementation:**
- [ ] Use `react-i18next`
- [ ] Create translation files
- [ ] Add language switcher

---

## 🐛 BUG FIXES

### Known Issues

#### 1. Socket.IO Not Connected
**Status:** Known issue
**Priority:** HIGH
**Fix:** See item #2 above

#### 2. Student Balance Field Not Used
**Status:** Minor issue
**Priority:** LOW
**Impact:** Students have balance field but no way to earn money anymore
**Fix:** Either remove field or add new earning mechanism

#### 3. Old `referredStudents` Array
**Status:** Deprecated field
**Priority:** LOW
**Impact:** Both `referredStudents` and `directReferredStudents` exist
**Fix:**
- [ ] Migrate data from old to new field
- [ ] Remove old field from model
- [ ] Update any code still referencing old field

#### 4. Notification Stored But Not Displayed
**Status:** Known issue
**Priority:** MEDIUM
**Impact:** Notifications saved to DB but frontend doesn't show them
**Fix:**
- [ ] Add notification icon to admin dashboard header
- [ ] Add notification panel to marketer app
- [ ] Add notification icon to student app
- [ ] Implement mark as read functionality

---

## 📋 FUTURE FEATURES (Long-term)

### 1. Referral Contests
- Monthly/quarterly contests
- Top referrer prizes
- Leaderboard

### 2. Bonus Multipliers
- Double commission events
- Seasonal bonuses
- Special promotions

### 3. Training Materials
- Video tutorials for marketers
- Marketing materials (banners, flyers)
- Script templates

### 4. Advanced Marketer Tools
- Custom referral landing pages
- Branded referral links
- QR code generator
- Social media sharing tools

### 5. Admin Bulk Operations
- Bulk email to all marketers
- Bulk tier adjustments
- Bulk payment processing

### 6. Marketer Onboarding
- Welcome email sequence
- Tutorial videos
- First referral bonus

### 7. Gamification
- Badges for achievements
- Points system
- Unlock special features at certain levels

### 8. Payment Options
- Add Flutterwave support
- Add Paypal support
- Add bank transfer option

---

## 🔄 REFACTORING NEEDED

### Code Quality Improvements

#### 1. Controller Size
**Issue:** Some controllers are very large (e.g., `paymentController.js`)
**Fix:**
- [ ] Split into smaller functions
- [ ] Move helper logic to service files
- [ ] Separate concerns better

#### 2. DRY Violations
**Issue:** Repeated code for student/marketer operations
**Fix:**
- [ ] Create generic user controller
- [ ] Reuse common functions
- [ ] Reduce code duplication

#### 3. Error Messages
**Issue:** Inconsistent error message format
**Fix:**
- [ ] Standardize error response format
- [ ] Add error codes
- [ ] Improve error messages

#### 4. TypeScript Migration
**Issue:** No type safety
**Fix:**
- [ ] Gradually migrate to TypeScript
- [ ] Add type definitions
- [ ] Improve code reliability

---

## 📝 DOCUMENTATION NEEDED

### Code Documentation
- [ ] Add JSDoc comments to all functions
- [ ] Document complex logic
- [ ] Add examples in comments

### User Documentation
- [ ] Marketer onboarding guide
- [ ] Admin user manual
- [ ] FAQ page
- [ ] Video tutorials

### Developer Documentation
- [ ] Setup guide for new developers
- [ ] Architecture documentation
- [ ] Deployment guide
- [ ] Contribution guidelines

---

## ✅ COMPLETED (v2.0)

- ✅ Implemented tier-based referral system
- ✅ Added multi-level marketing (parent-child)
- ✅ Added PRO status system
- ✅ Added milestone bonuses
- ✅ Added partner levels (Silver/Gold/Platinum)
- ✅ Updated Marketer model with all new fields
- ✅ Created referralHelper.js with 8 utility functions
- ✅ Rewrote updateMarketerBalance() function
- ✅ Updated marketer registration to handle parent-child
- ✅ Removed ₦20,000 student bonus
- ✅ Updated admin dashboard to show tier info
- ✅ Created comprehensive documentation
- ✅ Created quick reference guide
- ✅ Created TODO list (this file)

---

## 🎯 SPRINT PLANNING

### Sprint 1 (Week 1) - CRITICAL ITEMS
- Build Marketer/Affiliate App
- Fix Socket.IO notifications
- Basic security improvements (hash PINs, rate limiting)

### Sprint 2 (Week 2) - HIGH PRIORITY
- Email notification system
- Analytics dashboard
- Search & filter improvements

### Sprint 3 (Week 3) - MEDIUM PRIORITY
- Marketer dashboard analytics
- API documentation
- Bug fixes

### Sprint 4 (Week 4) - POLISH
- Testing (unit, integration, E2E)
- Pagination
- Export features
- Mobile responsiveness

---

## 📞 Questions/Blockers

**Current Blockers:**
- None

**Questions to Answer:**
1. What are the "end-year benefits" and "mid-year benefits" for Gold/Platinum partners?
2. Should there be a minimum withdrawal amount for marketers?
3. Should marketers be able to see their parent/children in the hierarchy?
4. Should there be a limit to how many levels the MLM hierarchy can go? (Currently unlimited)

---

*This TODO list should be updated regularly as tasks are completed and new requirements emerge.*

**Next Review Date:** January 15, 2026
