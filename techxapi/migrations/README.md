# Database Migration Guide

## Overview
After deploying the referral system fixes, you MUST run these migration scripts to update existing marketer data.

## Prerequisites
- Code deployed to server
- Database backup completed
- Node.js environment configured
- `.env` file with `MONGO_URI` present

## Migration Scripts

### 1. Add Monthly Tracking Fields
**File:** `migrations/addMonthlyTracking.js`  
**Purpose:** Adds `monthlyReferrals`, `lastMonthReset`, and `monthlyPerformanceHistory` to all existing marketers

**Run:**
```bash
cd techxapi
node migrations/addMonthlyTracking.js
```

**Expected Output:**
```
✅ Connected to database
Found 45 marketers
Progress: 10/45
Progress: 20/45
Progress: 30/45
Progress: 40/45

✅ Migration complete!
   Updated: 45 marketers
   Skipped: 0 marketers (already migrated)
```

### 2. Recalculate Tiers
**File:** `migrations/recalculateTiers.js`  
**Purpose:** Fixes marketers in wrong tier due to old tier boundaries (6th and 12th referrals)

**Run:**
```bash
node migrations/recalculateTiers.js
```

**Expected Output:**
```
✅ Connected to database
Found 45 marketers

✅ Tier Recalculation Complete!
   Upgraded: 8 marketers
   Downgraded: 0 marketers
   Unchanged: 37 marketers

📊 Tier Changes:
╔════════════╦════════════════════╦═══════════╦═════════╦═════════╗
║ Marketer ID║ Name               ║ Referrals ║ Old Tier║ New Tier║
╠════════════╬════════════════════╬═══════════╬═════════╬═════════╣
║ 123456     ║ John Doe           ║         6 ║    1    ║    2 ↑  ║
║ 789012     ║ Jane Smith         ║        12 ║    2    ║    3 ↑  ║
╚════════════╩════════════════════╩═══════════╩═════════╩═════════╝
```

## Running Order

**IMPORTANT:** Run in this exact order!

1. **Backup database** (mandatory!)
2. Run `addMonthlyTracking.js` first
3. Run `recalculateTiers.js` second
4. Verify results (see below)

## Verification

### Check Monthly Fields Added
```javascript
// In MongoDB shell or Compass
db.marketers.findOne({})

// Should show:
{
  // ... other fields
  monthlyReferrals: 0,
  lastMonthReset: ISODate("2026-01-12T09:30:00.000Z"),
  monthlyPerformanceHistory: []
}
```

### Check Tier Recalculation
```javascript
// Find marketers with 6 referrals
db.marketers.find({ totalDirectReferrals: 6 })

// Verify currentTier is 2 (not 1)
```

## Rollback Procedure

If something goes wrong:

### 1. Restore Database Backup
```bash
mongorestore --uri="your-mongo-uri" --drop /path/to/backup
```

### 2. Revert Code
```bash
git revert <commit-hash>
```

## Common Issues

### Issue: "MongoError: E11000 duplicate key"
**Solution:** Run migrations on a clean state, don't run twice

### Issue: "Cannot find module ../model/Marketer"
**Solution:** Run from `techxapi` directory: `node migrations/addMonthlyTracking.js`

### Issue: "Connection refused"
**Solution:** Check `.env` file has correct `MONGO_URI`

## Post-Migration Checklist

- [ ] Both migration scripts completed successfully
- [ ] No errors in output
- [ ] Verify sample marketers have new fields
- [ ] Verify tier upgrades are correct (6→Tier 2, 12→Tier 3)
- [ ] Server restarted
- [ ] Test payment processing
- [ ] Monitor logs for any issues

## Timeline

- **Preparation:** 15 minutes (backup, review)
- **Execution:** 5 minutes (both scripts)
- **Verification:** 10 minutes
- **Total:** ~30 minutes

## Support

If migrations fail:
1. **DO NOT PANIC**
2. Check error message
3. Restore from backup
4. Contact development team
5. Do not attempt manual fixes

---

**Last Updated:** 2026-01-12  
**Version:** 1.0
