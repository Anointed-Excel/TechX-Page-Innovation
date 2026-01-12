/**
 * Migration: Recalculate Tiers for Existing Marketers
 * Run this AFTER addMonthlyTracking.js
 * 
 * This fixes marketers who are in the wrong tier due to old boundary logic
 * (e.g., 6 referrals should be Tier 2, not Tier 1)
 * 
 * Usage: node migrations/recalculateTiers.js
 */

const mongoose = require('mongoose');
const Marketer = require('../model/Marketer');
const { calculateTier } = require('../utils/referralHelper');
require('dotenv').config();

async function recalculateTiers() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to database');

        // Find all marketers
        const marketers = await Marketer.find({});
        console.log(`Found ${marketers.length} marketers`);

        let upgraded = 0;
        let downgraded = 0;
        let unchanged = 0;

        const changes = [];

        for (const marketer of marketers) {
            const oldTier = marketer.currentTier;
            const correctTier = calculateTier(marketer.totalDirectReferrals);

            if (oldTier !== correctTier) {
                changes.push({
                    marketerId: marketer.marketerId,
                    name: `${marketer.firstName} ${marketer.lastName}`,
                    referrals: marketer.totalDirectReferrals,
                    oldTier,
                    newTier: correctTier
                });

                marketer.currentTier = correctTier;
                await marketer.save();

                if (correctTier > oldTier) {
                    upgraded++;
                } else {
                    downgraded++;
                }
            } else {
                unchanged++;
            }
        }

        console.log(`\n✅ Tier Recalculation Complete!`);
        console.log(`   Upgraded: ${upgraded} marketers`);
        console.log(`   Downgraded: ${downgraded} marketers`);
        console.log(`   Unchanged: ${unchanged} marketers`);

        if (changes.length > 0) {
            console.log(`\n📊 Tier Changes:`);
            console.log(`╔════════════╦════════════════════╦═══════════╦═════════╦═════════╗`);
            console.log(`║ Marketer ID║ Name               ║ Referrals ║ Old Tier║ New Tier║`);
            console.log(`╠════════════╬════════════════════╬═══════════╬═════════╬═════════╣`);

            changes.forEach(change => {
                const id = change.marketerId || 'N/A';
                const name = change.name.padEnd(18).substring(0, 18);
                const refs = String(change.referrals).padStart(9);
                const arrow = change.newTier > change.oldTier ? '↑' : '↓';

                console.log(`║ ${id}  ║ ${name} ║ ${refs} ║    ${change.oldTier}    ║    ${change.newTier} ${arrow}  ║`);
            });

            console.log(`╚════════════╩════════════════════╩═══════════╩═════════╩═════════╝`);
        }

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Migration failed:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
}

recalculateTiers();
