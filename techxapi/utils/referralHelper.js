/**
 * PAGE INNOVATIONS REFERRAL REWARD SYSTEM
 * Helper functions for tier-based multi-level marketing system
 */

/**
 * Calculate marketer's tier based on total direct referrals
 * ALIGNED WITH PAGE INNOVATIONS REFERRAL PROGRAM MODEL PDF
 * Tier 1: 1-5 referrals    (8% commission)
 * Tier 2: 6-12 referrals   (10% commission)
 * Tier 3: 13-17 referrals  (12% commission)
 * Tier 4: 18-24 referrals  (15% commission)
 * Tier 5: 25+ referrals    (15% commission, no upper limit)
 */
const calculateTier = (totalReferrals) => {
    if (totalReferrals >= 25) return 5;  // 25+
    if (totalReferrals >= 18) return 4;  // 18-24
    if (totalReferrals >= 13) return 3;  // 13-17
    if (totalReferrals >= 6) return 2;   // 6-12 (FIXED: was >= 7)
    return 1;                            // 1-5
};

/**
 * Get commission percentage for a given tier
 * Tier 1: 8%
 * Tier 2: 10%
 * Tier 3: 12%
 * Tier 4: 15%
 * Tier 5: 15%
 */
const getCommissionRate = (tier) => {
    const rates = {
        1: 0.08,  // 8%
        2: 0.10,  // 10%
        3: 0.12,  // 12%
        4: 0.15,  // 15%
        5: 0.15   // 15%
    };
    return rates[tier] || 0.08;
};

/**
 * Check if a referral number is a milestone
 * Milestones: 6th (20%), 12th (30%), 18th (40%), 24th (50%), 31st+ (50%)
 * Returns: { isMilestone: boolean, bonusPercentage: number }
 */
const checkMilestone = (referralNumber) => {
    const milestones = {
        6: 0.20,   // 20%
        12: 0.30,  // 30%
        18: 0.40,  // 40%
        24: 0.50,  // 50%
    };

    // Check if it's exactly a defined milestone
    if (milestones[referralNumber]) {
        return {
            isMilestone: true,
            bonusPercentage: milestones[referralNumber]
        };
    }

    // 31st and onwards get 50% bonus
    if (referralNumber >= 31) {
        return {
            isMilestone: true,
            bonusPercentage: 0.50
        };
    }

    return {
        isMilestone: false,
        bonusPercentage: 0
    };
};

/**
 * Calculate milestone bonus amount
 * @param {number} coursePrice - The course price
 * @param {number} bonusPercentage - Bonus percentage (e.g., 0.20 for 20%)
 * @returns {number} - Bonus amount
 */
const calculateMilestoneBonus = (coursePrice, bonusPercentage) => {
    return coursePrice * bonusPercentage;
};

/**
 * Check if marketer qualifies for PRO status
 * Requirement: Minimum 3 direct referrals + 2 child referrals
 * @param {number} directReferrals - Number of students directly referred
 * @param {number} childReferrals - Number of marketers (children) recruited
 * @returns {boolean}
 */
const checkPROEligibility = (directReferrals, childReferrals) => {
    return directReferrals >= 3 && childReferrals >= 2;
};

/**
 * Get parent-child commission split based on tier
 * @param {number} tier - Current tier
 * @param {number} totalCommission - Total commission amount
 * @returns {object} - { childAmount, parentAmount }
 */
const getParentChildSplit = (tier, totalCommission) => {
    const splits = {
        1: { child: 0.06, parent: 0.02 }, // Tier 1: 6% child, 2% parent (total 8%)
        2: { child: 0.08, parent: 0.02 }, // Tier 2: 8% child, 2% parent (total 10%)
        3: { child: 0.10, parent: 0.02 }, // Tier 3: 10% child, 2% parent (total 12%)
        4: { child: 0.12, parent: 0.03 }, // Tier 4: 12% child, 3% parent (total 15%)
        5: { child: 0.12, parent: 0.03 }  // Tier 5: Same as Tier 4
    };

    const split = splits[tier] || splits[1];

    return {
        childAmount: totalCommission * (split.child / (split.child + split.parent)),
        parentAmount: totalCommission * (split.parent / (split.child + split.parent))
    };
};

/**
 * Get partner level based on total referrals
 * Silver: 1-30 referrals
 * Gold: 31-61 referrals
 * Platinum: 62+ referrals
 */
const getPartnerLevel = (totalReferrals) => {
    if (totalReferrals >= 62) return 'platinum';
    if (totalReferrals >= 31) return 'gold';
    return 'silver';
};

/**
 * Get monthly target based on tier
 * Tier 1: 5/month, Tier 2: 6/month, Tier 3: 7/month
 * Tier 4: 8/month, Tier 5: 9/month
 */
const getMonthlyTarget = (tier) => {
    const targets = {
        1: 5,
        2: 6,
        3: 7,
        4: 8,
        5: 9
    };
    return targets[tier] || 5;
};

/**
 * Check if marketer met their monthly target
 * @param {number} tier - Current tier
 * @param {number} monthlyReferrals - Referrals made this month
 * @returns {object} - { metTarget: boolean, target: number, actual: number, deficit: number }
 */
const checkMonthlyPerformance = (tier, monthlyReferrals) => {
    const target = getMonthlyTarget(tier);
    const metTarget = monthlyReferrals >= target;
    const deficit = metTarget ? 0 : target - monthlyReferrals;

    return {
        metTarget,
        target,
        actual: monthlyReferrals,
        deficit
    };
};

/**
 * Reset monthly referrals if a new month has started
 * @param {object} marketer - Marketer document
 * @returns {boolean} - true if reset occurred
 */
const resetMonthlyReferrals = (marketer) => {
    const now = new Date();
    const lastReset = new Date(marketer.lastMonthReset);

    // Check if we're in a new month
    const isNewMonth = now.getMonth() !== lastReset.getMonth() ||
        now.getFullYear() !== lastReset.getFullYear();

    if (isNewMonth) {
        // Save last month's performance to history
        const performance = checkMonthlyPerformance(marketer.currentTier, marketer.monthlyReferrals);

        marketer.monthlyPerformanceHistory.push({
            month: lastReset,
            referrals: marketer.monthlyReferrals,
            target: performance.target,
            metTarget: performance.metTarget
        });

        // Reset counter
        marketer.monthlyReferrals = 0;
        marketer.lastMonthReset = now;

        return true;
    }

    return false;
};

/**
 * Calculate how many more referrals needed to reach next tier
 * @param {number} totalReferrals - Current total direct referrals
 * @returns {number} - Number of referrals needed (0 if at max tier)
 */
const calculateReferralsToNextTier = (totalReferrals) => {
    if (totalReferrals < 6) return 6 - totalReferrals;
    if (totalReferrals < 13) return 13 - totalReferrals;
    if (totalReferrals < 18) return 18 - totalReferrals;
    if (totalReferrals < 25) return 25 - totalReferrals;
    return 0; // Already at max tier
};

/**
 * Get the threshold for next tier
 * @param {number} currentTier - Current tier (1-5)
 * @returns {number} - Referrals needed to reach next tier
 */
const getNextTierThreshold = (currentTier) => {
    const thresholds = { 1: 6, 2: 13, 3: 18, 4: 25, 5: 25 };
    return thresholds[currentTier] || 25;
};

/**
 * Calculate commission rate for next tier
 * @param {number} totalReferrals - Current total direct referrals
 * @returns {string} - Next tier commission percentage (e.g., "10%")
 */
const calculateNextTierCommission = (totalReferrals) => {
    const remainingToNext = calculateReferralsToNextTier(totalReferrals);
    if (remainingToNext === 0) return '15%'; // Already at max

    const nextTier = calculateTier(totalReferrals + remainingToNext);
    return (getCommissionRate(nextTier) * 100) + '%';
};

module.exports = {
    calculateTier,
    getCommissionRate,
    checkMilestone,
    calculateMilestoneBonus,
    checkPROEligibility,
    getParentChildSplit,
    getPartnerLevel,
    getMonthlyTarget,
    checkMonthlyPerformance,
    resetMonthlyReferrals,
    calculateReferralsToNextTier,
    getNextTierThreshold,
    calculateNextTierCommission
};
