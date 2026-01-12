/**
 * Comprehensive Test Suite for TechX Referral System
 * Tests all aspects of the tier-based MLM commission system
 * 
 * Run: node tests/referralSystemTests.js
 */

const mongoose = require('mongoose');
const Marketer = require('../model/Marketer');
const Student = require('../model/Student');
const {
    calculateTier,
    getCommissionRate,
    checkMilestone,
    calculateMilestoneBonus,
    checkPROEligibility,
    getParentChildSplit,
    getPartnerLevel,
    getMonthlyTarget,
    checkMonthlyPerformance,
    resetMonthlyReferrals
} = require('../utils/referralHelper');
require('dotenv').config();

// Test counter
let passed = 0;
let failed = 0;
const failures = [];

// Helper function for assertions
function assert(condition, testName, expected, actual) {
    if (condition) {
        console.log(`✅ PASS: ${testName}`);
        passed++;
    } else {
        console.log(`❌ FAIL: ${testName}`);
        console.log(`   Expected: ${JSON.stringify(expected)}`);
        console.log(`   Actual: ${JSON.stringify(actual)}`);
        failed++;
        failures.push({ testName, expected, actual });
    }
}

console.log('\n========================================');
console.log('   TECHX REFERRAL SYSTEM TEST SUITE');
console.log('========================================\n');

// ============================================
// TEST SUITE 1: TIER CALCULATIONS
// ============================================
console.log('📊 TEST SUITE 1: Tier Calculations\n');

assert(calculateTier(1) === 1, 'Tier 1: 1 referral', 1, calculateTier(1));
assert(calculateTier(5) === 1, 'Tier 1: 5 referrals (boundary)', 1, calculateTier(5));
assert(calculateTier(6) === 2, 'Tier 2: 6 referrals (FIXED boundary)', 2, calculateTier(6));
assert(calculateTier(12) === 2, 'Tier 2: 12 referrals (boundary)', 2, calculateTier(12));
assert(calculateTier(13) === 3, 'Tier 3: 13 referrals', 3, calculateTier(13));
assert(calculateTier(17) === 3, 'Tier 3: 17 referrals (boundary)', 3, calculateTier(17));
assert(calculateTier(18) === 4, 'Tier 4: 18 referrals', 4, calculateTier(18));
assert(calculateTier(24) === 4, 'Tier 4: 24 referrals (boundary)', 4, calculateTier(24));
assert(calculateTier(25) === 5, 'Tier 5: 25 referrals', 5, calculateTier(25));
assert(calculateTier(100) === 5, 'Tier 5: 100 referrals (continues)', 5, calculateTier(100));

// ============================================
// TEST SUITE 2: COMMISSION RATES
// ============================================
console.log('\n💰 TEST SUITE 2: Commission Rates\n');

assert(getCommissionRate(1) === 0.08, 'Tier 1: 8%', 0.08, getCommissionRate(1));
assert(getCommissionRate(2) === 0.10, 'Tier 2: 10%', 0.10, getCommissionRate(2));
assert(getCommissionRate(3) === 0.12, 'Tier 3: 12%', 0.12, getCommissionRate(3));
assert(getCommissionRate(4) === 0.15, 'Tier 4: 15%', 0.15, getCommissionRate(4));
assert(getCommissionRate(5) === 0.15, 'Tier 5: 15%', 0.15, getCommissionRate(5));

// Test commission calculations
const testAmount = 100000;
assert(testAmount * 0.08 === 8000, 'Tier 1 commission on ₦100k', 8000, testAmount * 0.08);
assert(testAmount * 0.10 === 10000, 'Tier 2 commission on ₦100k', 10000, testAmount * 0.10);
assert(testAmount * 0.12 === 12000, 'Tier 3 commission on ₦100k', 12000, testAmount * 0.12);
assert(testAmount * 0.15 === 15000, 'Tier 4 commission on ₦100k', 15000, testAmount * 0.15);

// ============================================
// TEST SUITE 3: MILESTONE BONUSES
// ============================================
console.log('\n🎯 TEST SUITE 3: Milestone Bonuses\n');

const ms6 = checkMilestone(6);
assert(ms6.isMilestone === true && ms6.bonusPercentage === 0.20,
    '6th referral: 20% milestone', { isMilestone: true, bonus: 0.20 }, ms6);

const ms12 = checkMilestone(12);
assert(ms12.isMilestone === true && ms12.bonusPercentage === 0.30,
    '12th referral: 30% milestone', { isMilestone: true, bonus: 0.30 }, ms12);

const ms18 = checkMilestone(18);
assert(ms18.isMilestone === true && ms18.bonusPercentage === 0.40,
    '18th referral: 40% milestone', { isMilestone: true, bonus: 0.40 }, ms18);

const ms24 = checkMilestone(24);
assert(ms24.isMilestone === true && ms24.bonusPercentage === 0.50,
    '24th referral: 50% milestone', { isMilestone: true, bonus: 0.50 }, ms24);

const ms31 = checkMilestone(31);
assert(ms31.isMilestone === true && ms31.bonusPercentage === 0.50,
    '31st referral: 50% recurring', { isMilestone: true, bonus: 0.50 }, ms31);

const ms7 = checkMilestone(7);
assert(ms7.isMilestone === false, '7th referral: no milestone', false, ms7.isMilestone);

// Test bonus calculations
assert(calculateMilestoneBonus(100000, 0.20) === 20000,
    '20% bonus on ₦100k', 20000, calculateMilestoneBonus(100000, 0.20));
assert(calculateMilestoneBonus(100000, 0.50) === 50000,
    '50% bonus on ₦100k', 50000, calculateMilestoneBonus(100000, 0.50));

// ============================================
// TEST SUITE 4: PRO STATUS
// ============================================
console.log('\n🏆 TEST SUITE 4: PRO Status Eligibility\n');

assert(checkPROEligibility(3, 2) === true, 'PRO: 3 direct + 2 child', true, checkPROEligibility(3, 2));
assert(checkPROEligibility(5, 3) === true, 'PRO: 5 direct + 3 child', true, checkPROEligibility(5, 3));
assert(checkPROEligibility(2, 2) === false, 'Not PRO: 2 direct + 2 child', false, checkPROEligibility(2, 2));
assert(checkPROEligibility(3, 1) === false, 'Not PRO: 3 direct + 1 child', false, checkPROEligibility(3, 1));
assert(checkPROEligibility(0, 0) === false, 'Not PRO: 0 + 0', false, checkPROEligibility(0, 0));

// ============================================
// TEST SUITE 5: PARENT-CHILD SPLITS
// ============================================
console.log('\n👥 TEST SUITE 5: Parent-Child Commission Splits\n');

// Tier 1: 6% child, 2% parent (total 8%)
const split1 = getParentChildSplit(1, 8000);
assert(Math.abs(split1.childAmount - 6000) < 0.01 && Math.abs(split1.parentAmount - 2000) < 0.01,
    'Tier 1 split: 6k child, 2k parent', { child: 6000, parent: 2000 }, split1);

// Tier 2: 8% child, 2% parent (total 10%)
const split2 = getParentChildSplit(2, 10000);
assert(Math.abs(split2.childAmount - 8000) < 0.01 && Math.abs(split2.parentAmount - 2000) < 0.01,
    'Tier 2 split: 8k child, 2k parent', { child: 8000, parent: 2000 }, split2);

// Tier 3: 10% child, 2% parent (total 12%)
const split3 = getParentChildSplit(3, 12000);
assert(Math.abs(split3.childAmount - 10000) < 0.01 && Math.abs(split3.parentAmount - 2000) < 0.01,
    'Tier 3 split: 10k child, 2k parent', { child: 10000, parent: 2000 }, split3);

// Tier 4: 12% child, 3% parent (total 15%)
const split4 = getParentChildSplit(4, 15000);
assert(Math.abs(split4.childAmount - 12000) < 0.01 && Math.abs(split4.parentAmount - 3000) < 0.01,
    'Tier 4 split: 12k child, 3k parent', { child: 12000, parent: 3000 }, split4);

// Verify total equals original
assert(Math.abs((split3.childAmount + split3.parentAmount) - 12000) < 0.01,
    'Split totals match original', 12000, split3.childAmount + split3.parentAmount);

// ============================================
// TEST SUITE 6: PARTNER LEVELS
// ============================================
console.log('\n🥇 TEST SUITE 6: Partner Levels\n');

assert(getPartnerLevel(1) === 'silver', 'Silver: 1 referral', 'silver', getPartnerLevel(1));
assert(getPartnerLevel(30) === 'silver', 'Silver: 30 referrals', 'silver', getPartnerLevel(30));
assert(getPartnerLevel(31) === 'gold', 'Gold: 31 referrals', 'gold', getPartnerLevel(31));
assert(getPartnerLevel(61) === 'gold', 'Gold: 61 referrals', 'gold', getPartnerLevel(61));
assert(getPartnerLevel(62) === 'platinum', 'Platinum: 62 referrals', 'platinum', getPartnerLevel(62));
assert(getPartnerLevel(100) === 'platinum', 'Platinum: 100 referrals', 'platinum', getPartnerLevel(100));

// ============================================
// TEST SUITE 7: MONTHLY TARGETS
// ============================================
console.log('\n📅 TEST SUITE 7: Monthly Targets\n');

assert(getMonthlyTarget(1) === 5, 'Tier 1: 5/month', 5, getMonthlyTarget(1));
assert(getMonthlyTarget(2) === 6, 'Tier 2: 6/month', 6, getMonthlyTarget(2));
assert(getMonthlyTarget(3) === 7, 'Tier 3: 7/month', 7, getMonthlyTarget(3));
assert(getMonthlyTarget(4) === 8, 'Tier 4: 8/month', 8, getMonthlyTarget(4));
assert(getMonthlyTarget(5) === 9, 'Tier 5: 9/month', 9, getMonthlyTarget(5));

// ============================================
// TEST SUITE 8: MONTHLY PERFORMANCE
// ============================================
console.log('\n📈 TEST SUITE 8: Monthly Performance Checks\n');

const perf1 = checkMonthlyPerformance(2, 6); // Met target
assert(perf1.metTarget === true && perf1.target === 6 && perf1.actual === 6 && perf1.deficit === 0,
    'Met target: 6/6', { met: true, deficit: 0 }, perf1);

const perf2 = checkMonthlyPerformance(2, 4); // Not met
assert(perf2.metTarget === false && perf2.deficit === 2,
    'Missed target: 4/6 (2 short)', { met: false, deficit: 2 }, perf2);

const perf3 = checkMonthlyPerformance(3, 10); // Exceeded
assert(perf3.metTarget === true && perf3.deficit === 0,
    'Exceeded target: 10/7', { met: true, deficit: 0 }, perf3);

// ============================================
// TEST SUITE 9: MONTH RESET LOGIC
// ============================================
console.log('\n🔄 TEST SUITE 9: Monthly Reset Logic\n');

// Create test marketer object
const testMarketer = {
    currentTier: 2,
    monthlyReferrals: 5,
    lastMonthReset: new Date('2026-01-01'),
    monthlyPerformanceHistory: [],
    save: async function () { }
};

// Test same month (should not reset)
const noReset = resetMonthlyReferrals(testMarketer);
assert(noReset === false, 'Same month: no reset', false, noReset);
assert(testMarketer.monthlyReferrals === 5, 'Counter unchanged', 5, testMarketer.monthlyReferrals);

// Test new month (should reset)
testMarketer.lastMonthReset = new Date('2025-12-15'); // Last month
const didReset = resetMonthlyReferrals(testMarketer);
assert(didReset === true, 'New month: reset occurred', true, didReset);
assert(testMarketer.monthlyReferrals === 0, 'Counter reset to 0', 0, testMarketer.monthlyReferrals);
assert(testMarketer.monthlyPerformanceHistory.length === 1, 'History saved', 1, testMarketer.monthlyPerformanceHistory.length);

// ============================================
// TEST SUITE 10: INTEGRATION SCENARIOS
// ============================================
console.log('\n🔗 TEST SUITE 10: Real-World Integration Scenarios\n');

// Scenario 1: Marketer reaches 6th referral (tier upgrade + milestone)
const scenario1Tier = calculateTier(6);
const scenario1Commission = 100000 * getCommissionRate(scenario1Tier);
const scenario1Milestone = checkMilestone(6);
const scenario1Bonus = scenario1Milestone.isMilestone ? calculateMilestoneBonus(100000, scenario1Milestone.bonusPercentage) : 0;
const scenario1Total = scenario1Commission + scenario1Bonus;

assert(scenario1Tier === 2, 'Scenario 1: Tier upgraded to 2', 2, scenario1Tier);
assert(scenario1Commission === 10000, 'Scenario 1: Commission ₦10k', 10000, scenario1Commission);
assert(scenario1Bonus === 20000, 'Scenario 1: Milestone bonus ₦20k', 20000, scenario1Bonus);
assert(scenario1Total === 30000, 'Scenario 1: Total ₦30k (if PRO)', 30000, scenario1Total);

// Scenario 2: Child marketer with parent (Tier 3, ₦150k payment)
const payment = 150000;
const childTier = 3;
const totalCommission = payment * getCommissionRate(childTier); // 18000
const split = getParentChildSplit(childTier, totalCommission);

assert(totalCommission === 18000, 'Scenario 2: Total commission ₦18k', 18000, totalCommission);
assert(Math.abs(split.childAmount - 15000) < 1, 'Scenario 2: Child gets ₦15k', 15000, Math.round(split.childAmount));
assert(Math.abs(split.parentAmount - 3000) < 1, 'Scenario 2: Parent gets ₦3k', 3000, Math.round(split.parentAmount));

// ============================================
// RESULTS SUMMARY
// ============================================
console.log('\n========================================');
console.log('           TEST RESULTS');
console.log('========================================\n');
console.log(`Total Tests: ${passed + failed}`);
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%\n`);

if (failed > 0) {
    console.log('⚠️  FAILED TESTS:\n');
    failures.forEach((failure, index) => {
        console.log(`${index + 1}. ${failure.testName}`);
        console.log(`   Expected: ${JSON.stringify(failure.expected)}`);
        console.log(`   Actual: ${JSON.stringify(failure.actual)}\n`);
    });
    process.exit(1);
} else {
    console.log('🎉 ALL TESTS PASSED!\n');
    console.log('✅ Tier calculations correct');
    console.log('✅ Commission rates verified');
    console.log('✅ Milestone bonuses working');
    console.log('✅ PRO status logic validated');
    console.log('✅ Parent-child splits accurate');
    console.log('✅ Partner levels correct');
    console.log('✅ Monthly targets implemented');
    console.log('✅ Monthly performance tracking functional');
    console.log('✅ Month reset logic working');
    console.log('✅ Integration scenarios validated\n');
    console.log('========================================\n');
    process.exit(0);
}
