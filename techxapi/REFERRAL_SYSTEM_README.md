# TechX Referral System - Operations Guide

**Version:** 1.0  
**Last Updated:** 2026-01-12  
**Status:** Production Ready ✅

---

## 📋 Quick Reference

| Item | Details |
|------|---------|
| **System Type** | 5-Tier MLM Commission System |
| **Commission Range** | 8% - 15% |
| **Monthly Targets** | 5-9 referrals/month (tier-based) |
| **Partner Levels** | Silver (1-30), Gold (31-61), Platinum (62+) |
| **Total Tests** | 63/63 passing (100%) |
| **Last Migration** | 2026-01-12 ✅ |

---

## 🎯 How It Works

### Tier System
```
Tier 1: 1-5 referrals   → 8% commission  → Target: 5/month
Tier 2: 6-12 referrals  → 10% commission → Target: 6/month
Tier 3: 13-17 referrals → 12% commission → Target: 7/month
Tier 4: 18-24 referrals → 15% commission → Target: 8/month
Tier 5: 25+ referrals   → 15% commission → Target: 9/month
```

### Milestone Bonuses (PRO Members Only)
- 6th referral: +20% bonus
- 12th referral: +30% bonus
- 18th referral: +40% bonus
- 24th referral: +50% bonus
- 31st+ referrals: +50% bonus (recurring)

**PRO Requirement:** 3 direct student referrals + 2 child marketer referrals

### Parent-Child Commission Splits
When a child marketer earns commission, it's split:
- **Tier 1-3:** 2% to parent
- **Tier 4-5:** 3% to parent
- Remainder goes to child

---

## 📁 File Locations

### Backend (Node.js/Express)
```
techxapi/
├── controllers/
│   ├── paymentController.js      # Commission processing
│   └── marketerController.js     # API endpoints (enhanced)
├── utils/
│   └── referralHelper.js         # All tier calculations
├── model/
│   └── Marketer.js               # Marketer schema with monthly fields
├── migrations/
│   ├── addMonthlyTracking.js     # Monthly fields migration
│   ├── recalculateTiers.js       # Tier recalculation
│   └── README.md                 # Migration instructions
└── tests/
    ├── referralSystemTests.js    # 63 comprehensive tests
    ├── testTierCalculations.js   # Quick tier tests
    └── testTierInfoAPI.js        # API response tests
```

### Mobile App (Android)
```
tech-x-mobile-tech-x-mobile/
├── app/src/main/java/.../
│   └── marketerDashboard/fragments/marketerHome/
│       ├── model/TierInfo.java                    # Tier data model
│       └── ui/MarketerHomeFragment.java           # Display logic
└── app/src/main/res/
    ├── layout/
    │   ├── card_tier_info.xml                     # Tier card UI
    │   └── fragment_marketer_home.xml             # Updated layout
    ├── drawable/
    │   └── rounded_background_light.xml           # Background drawable
    └── values/
        └── colors.xml                              # Tier colors added
```

---

## 🔌 API Endpoints

### Get Marketer Details (Enhanced)
```http
GET /marketer/:id
```

**Response includes:**
```json
{
  "marketerinfo": { ... },
  "tierInfo": {
    "currentTier": 3,
    "commissionRate": "12%",
    "monthlyTarget": 7,
    "monthlyProgress": 5,
    "totalReferrals": 15,
    "referralsToNextTier": 3,
    "tierProgress": 83,
    "isPRO": true
  },
  "referredStudents": [ ... ]
}
```

### Payment Webhook (Paystack)
```http
POST /payment/payment-webhook
```
**Purpose:** Triggers commission calculation and distribution

**Flow:**
1. Student payment verified
2. Marketer tier calculated
3. Commission computed
4. Milestone bonus checked (if PRO)
5. Parent commission calculated (if has parent)
6. Balances updated
7. Monthly counter incremented
8. Notifications sent

---

## 🔍 Monitoring & Logs

### What to Watch For

#### Daily
- Commission payments processing correctly
- No webhook errors in logs
- Marketer balance updates

#### Weekly
- Tier upgrades happening at correct boundaries
- Monthly counter incrementing
- PRO status changes

#### Monthly (1st of month)
- Automatic month reset occurred
- Performance history saved
- Counters reset to 0

### Log Locations

**Console Logs:**
```javascript
// In paymentController.js
console.log('💰 Commission calculation:', {...});
console.log('📊 Monthly Performance:', {...});
console.log('🎯 Tier upgrade:', {...});
```

**Check logs for:**
- "Tier upgrade" messages
- "Monthly Performance" messages
- Any error messages

---

## 🐛 Troubleshooting

### Issue: Marketer not getting commission

**Check:**
1. Is payment webhook being called? (Check logs)
2. Is referrerID correctly set on student?
3. Is paymentStatus === 'success'?
4. Check marketer balance field

**Debug:**
```javascript
// In MongoDB
db.marketers.findOne({ marketerId: "123456" })
db.students.findOne({ _id: studentId })
```

---

### Issue: Wrong tier displayed

**Check:**
1. Run: `node migrations/recalculateTiers.js`
2. Verify totalDirectReferrals count
3. Check tier calculation: `calculateTier(totalReferrals)`

**Expected Boundaries:**
- 6 referrals = Tier 2 (NOT Tier 1)
- 13 referrals = Tier 3
- 18 referrals = Tier 4
- 25 referrals = Tier 5

---

### Issue: Monthly counter not resetting

**Check:**
1. Is `lastMonthReset` field present?
2. Run migration: `node migrations/addMonthlyTracking.js`
3. Verify date comparison logic

**Manual Reset:**
```javascript
// In MongoDB
db.marketers.updateMany(
  {},
  {
    $set: {
      monthlyReferrals: 0,
      lastMonthReset: new Date()
    },
    $push: {
      monthlyPerformanceHistory: {
        month: "December 2025",
        referrals: 5,
        target: 7,
        achieved: false
      }
    }
  }
)
```

---

### Issue: Milestone bonus not paid

**Check:**
1. Is marketer PRO? (isPRO === true)
2. PRO requires: 3 direct students + 2 child marketers
3. Check totalDirectReferrals and childMarketers.length
4. Verify referral count is exactly 6, 12, 18, 24, or 31+

**Debug:**
```javascript
const { checkPROEligibility, checkMilestone } = require('./utils/referralHelper');

console.log('PRO?', checkPROEligibility(directStudents, childMarketers));
console.log('Milestone?', checkMilestone(totalReferrals));
```

---

### Issue: Parent not getting commission

**Check:**
1. Does child marketer have parentMarketer field?
2. Is parentMarketer valid ObjectId?
3. Check parent tier (must be Tier 1+)
4. Verify split calculation

**Parent-Child Split Formula:**
```javascript
// Tier 1-3: 2% to parent
// Tier 4-5: 3% to parent

const { getParentChildSplit } = require('./utils/referralHelper');
const split = getParentChildSplit(tier, totalCommission);
// Returns: { childAmount, parentAmount, childPercentage, parentPercentage }
```

---

## 🚨 Emergency Procedures

### Rollback Database
```bash
# Restore from backup
mongorestore --uri="your-mongo-uri" --drop /path/to/backup-2026-01-12
```

### Disable Commissions Temporarily
```javascript
// In paymentController.js - Comment out line ~60
// await updateMarketerBalance(student, amountPaid, paymentReference);
```

### Fix Incorrect Commission (Manual)
```javascript
// In MongoDB
db.marketers.updateOne(
  { marketerId: "123456" },
  { 
    $inc: { balance: 10000 }, // Add ₦10,000
    $push: { 
      commissionHistory: {
        amount: 10000,
        date: new Date(),
        reason: "Manual correction - missing 6th milestone",
        adminId: "admin-id"
      }
    }
  }
)
```

---

## 📊 Database Schema

### Key Fields (Marketer Model)

```javascript
{
  marketerId: String,              // Unique referral code
  currentTier: Number,             // 1-5
  totalDirectReferrals: Number,    // Count of referred students
  isPRO: Boolean,                  // PRO member status
  partnerLevel: String,            // 'silver', 'gold', 'platinum'
  balance: Number,                 // Wallet balance (₦)
  
  // Monthly Tracking (NEW)
  monthlyReferrals: Number,        // Current month count
  lastMonthReset: Date,            // Last reset timestamp
  monthlyPerformanceHistory: [{    // Historical data
    month: String,
    referrals: Number,
    target: Number,
    achieved: Boolean
  }],
  
  // Relationships
  parentMarketer: ObjectId,        // Parent's _id
  childMarketers: [ObjectId],      // Children's _ids
  referredStudents: [ObjectId]     // Students' _ids
}
```

---

## 🧪 Testing

### Run All Tests
```bash
cd techxapi
node tests/referralSystemTests.js
```

**Expected Output:**
```
Total Tests: 63
✅ Passed: 63
❌ Failed: 0
Success Rate: 100.0%
```

### Test Specific Features
```bash
# Tier calculations only
node tests/testTierCalculations.js

# API response
node tests/testTierInfoAPI.js
```

### Manual Test Scenarios

**1. Test Tier Upgrade:**
- Find marketer with 5 referrals
- Process payment for 6th student
- Verify tier changes 1 → 2
- Check commission is 10% (not 8%)

**2. Test Milestone Bonus:**
- Find PRO marketer with 5 referrals
- Process payment for 6th student
- Verify bonus: ₦10k (10%) + ₦20k (20% milestone) = ₦30k total

**3. Test Monthly Reset:**
- Change marketer's lastMonthReset to last month
- Process a payment
- Verify monthlyReferrals reset to 1
- Check monthlyPerformanceHistory has new entry

---

## 📞 Support Contacts

### Technical Issues
- **Backend:** Check logs in server console
- **Database:** MongoDB Atlas dashboard
- **API:** Paystack dashboard for webhooks

### Business Decisions
- **Year-end benefits:** Requires stakeholder decision
- **Commission disputes:** Check commission history in DB
- **Policy changes:** Update referralHelper.js constants

---

## 🔄 Monthly Maintenance

### Tasks for 1st of Each Month

1. **Verify Month Reset:**
   ```javascript
   // Check a few marketers
   db.marketers.find({}).limit(5).forEach(m => {
     print(`${m.marketerId}: Monthly=${m.monthlyReferrals}, Last Reset=${m.lastMonthReset}`);
   });
   ```

2. **Review Performance:**
   - How many marketers met targets?
   - Average referrals per tier?
   - Any consistent under-performers?

3. **Check Tier Distribution:**
   ```javascript
   db.marketers.aggregate([
     { $group: { _id: "$currentTier", count: { $sum: 1 } } },
     { $sort: { _id: 1 } }
   ])
   ```

---

## 📈 Analytics Queries

### Get Top Performers
```javascript
db.marketers.find({}).sort({ totalDirectReferrals: -1 }).limit(10)
```

### Marketers by Tier
```javascript
db.marketers.aggregate([
  { $group: { _id: "$currentTier", count: { $sum: 1 } } }
])
```

### PRO Members Count
```javascript
db.marketers.countDocuments({ isPRO: true })
```

### Monthly Performance Summary
```javascript
db.marketers.aggregate([
  { $project: {
      marketerId: 1,
      metTarget: { $gte: ["$monthlyReferrals", { $multiply: ["$currentTier", 4] }] }
  }},
  { $group: { _id: "$metTarget", count: { $sum: 1 } }}
])
```

---

## 🎓 Training Resources

### For New Admins
1. Read: `FINAL_SUMMARY.md` - Overall system overview
2. Read: `referral_deep_dive.md` - How everything works
3. Read: `migration_report.md` - Recent changes

### For Developers
1. Read: `tier_visibility_plan.md` - Mobile app integration
2. Read: `mobile_implementation_guide.md` - Step-by-step guide
3. Run: All test suites to understand system

### For Marketers (User-Facing)
- Create simple guide explaining:
  - How tiers work
  - Monthly targets
  - PRO benefits
  - Commission structure

---

## ⚠️ Known Limitations

1. **Year-End Benefits:** Not automated yet (manual distribution)
2. **Notifications:** No push notifications for tier upgrades yet
3. **Analytics Dashboard:** No visual dashboard yet (use MongoDB queries)
4. **Email Alerts:** No automated emails for performance

**All documented as TODOs for v2**

---

## 🚀 Deployment Checklist

Before going live:

- [ ] Database backed up
- [ ] All tests passing (63/63)
- [ ] Migrations run successfully
- [ ] API tested in staging
- [ ] Webhook endpoint verified
- [ ] Mobile app code integrated (or skipped for now)
- [ ] Team briefed on new system
- [ ] This README shared with team

After deployment:

- [ ] Monitor first payment processing
- [ ] Watch logs for errors
- [ ] Verify tier upgrades
- [ ] Check monthly reset (Feb 1st)
- [ ] Collect feedback from marketers

---

## 📝 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-01-12 | Initial production release |
| | | - Fixed tier boundaries |
| | | - Implemented monthly tracking |
| | | - Enhanced API with tier info |
| | | - Created mobile UI code |
| | | - All 63 tests passing |

---

## 📄 Additional Documentation

- `FINAL_SUMMARY.md` - Executive summary
- `referral_deep_dive.md` - Technical deep dive
- `spec_vs_implementation.md` - PDF specification compliance
- `tier_implementation_complete.md` - Mobile integration guide
- `migration_report.md` - Database migration results
- `COMPLETE_STATUS.md` - Current project status

---

**For Questions or Issues:**  
Check documentation first, then logs, then database. Most issues are solvable with the queries provided above.

**System Status:** 🟢 Production Ready | All Tests Passing | 100% Spec Compliant

---

*Last updated: 2026-01-12 by AI Assistant*
