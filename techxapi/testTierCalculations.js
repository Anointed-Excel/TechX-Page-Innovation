/**
 * Test script to verify tier calculation fixes
 * Run this to confirm tier boundaries match PDF specification
 */

const { calculateTier } = require('./utils/referralHelper');

console.log('=== TIER CALCULATION TESTS ===\n');

const tests = [
    { referrals: 1, expected: 1, desc: '1st referral' },
    { referrals: 5, expected: 1, desc: '5th referral (end of Tier 1)' },
    { referrals: 6, expected: 2, desc: '6th referral (FIXED: start of Tier 2)' },
    { referrals: 11, expected: 2, desc: '11th referral' },
    { referrals: 12, expected: 2, desc: '12th referral (end of Tier 2)' },
    { referrals: 13, expected: 3, desc: '13th referral (start of Tier 3)' },
    { referrals: 17, expected: 3, desc: '17th referral (end of Tier 3)' },
    { referrals: 18, expected: 4, desc: '18th referral (start of Tier 4)' },
    { referrals: 24, expected: 4, desc: '24th referral (end of Tier 4)' },
    { referrals: 25, expected: 5, desc: '25th referral (start of Tier 5)' },
    { referrals: 100, expected: 5, desc: '100th referral (Tier 5 continues)' }
];

let passed = 0;
let failed = 0;

tests.forEach(test => {
    const actual = calculateTier(test.referrals);
    const status = actual === test.expected ? '✅ PASS' : '❌ FAIL';

    if (actual === test.expected) {
        passed++;
    } else {
        failed++;
    }

    console.log(`${status} - ${test.desc}: Tier ${actual} (expected ${test.expected})`);
});

console.log(`\n=== RESULTS ===`);
console.log(`Passed: ${passed}/${tests.length}`);
console.log(`Failed: ${failed}/${tests.length}`);

if (failed === 0) {
    console.log('\n🎉 All tests passed! Tier calculations match PDF specification.');
} else {
    console.log('\n⚠️  Some tests failed. Review tier boundaries.');
}
