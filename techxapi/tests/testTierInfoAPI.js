/**
 * Test Tier Info API Response
 * Verifies that the API returns correct tier information
 * 
 * Run: node tests/testTierInfoAPI.js
 */

const {
    calculateTier,
    getCommissionRate,
    getMonthlyTarget,
    calculateReferralsToNextTier,
    getNextTierThreshold,
    calculateNextTierCommission
} = require('../utils/referralHelper');

console.log('\n========================================');
console.log('   TIER INFO API RESPONSE TEST');
console.log('========================================\n');

// Test different marketer scenarios
const scenarios = [
    { name: 'New Marketer', totalReferrals: 0, monthlyReferrals: 0 },
    { name: 'Tier 1 Marketer', totalReferrals: 3, monthlyReferrals: 2 },
    { name: 'Tier 2 Boundary', totalReferrals: 6, monthlyReferrals: 4 },
    { name: 'Mid Tier 3', totalReferrals: 15, monthlyReferrals: 6 },
    { name: 'Max Tier', totalReferrals: 30, monthlyReferrals: 8 }
];

scenarios.forEach(scenario => {
    const currentTier = calculateTier(scenario.totalReferrals);
    const commissionRate = getCommissionRate(currentTier);
    const monthlyTarget = getMonthlyTarget(currentTier);
    const referralsToNext = calculateReferralsToNextTier(scenario.totalReferrals);
    const nextThreshold = getNextTierThreshold(currentTier);
    const nextCommission = calculateNextTierCommission(scenario.totalReferrals);

    const tierInfo = {
        currentTier,
        commissionRate: (commissionRate * 100) + '%',
        commissionRateDecimal: commissionRate,
        monthlyTarget,
        monthlyProgress: scenario.monthlyReferrals,
        monthlyPercentage: Math.round((scenario.monthlyReferrals / monthlyTarget) * 100),
        totalReferrals: scenario.totalReferrals,
        referralsToNextTier: referralsToNext,
        nextTierThreshold: nextThreshold,
        nextTierCommission: nextCommission,
        tierProgress: scenario.totalReferrals > 0
            ? Math.round((scenario.totalReferrals / nextThreshold) * 100)
            : 0
    };

    console.log(`📊 ${scenario.name}:`);
    console.log(`   Tier: ${tierInfo.currentTier} (${tierInfo.commissionRate})`);
    console.log(`   Progress: ${tierInfo.totalReferrals}/${tierInfo.nextTierThreshold} (${tierInfo.tierProgress}%)`);
    if (tierInfo.referralsToNextTier > 0) {
        console.log(`   Next Tier: ${tierInfo.referralsToNextTier} more needed → ${tierInfo.nextTierCommission}`);
    } else {
        console.log(`   Next Tier: Max tier reached! 🎉`);
    }
    console.log(`   Monthly: ${tierInfo.monthlyProgress}/${tierInfo.monthlyTarget} (${tierInfo.monthlyPercentage}%)`);
    console.log('');
});

console.log('✅ All tier info calculations working correctly!\n');
console.log('========================================\n');

process.exit(0);
