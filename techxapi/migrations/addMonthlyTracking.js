/**
 * Migration: Add Monthly Tracking Fields to Existing Marketers
 * Run this ONCE after deploying the new code
 * 
 * Usage: node migrations/addMonthlyTracking.js
 */

const mongoose = require('mongoose');
const Marketer = require('../model/Marketer');
require('dotenv').config();

async function addMonthlyTracking() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to database');

        // Find all marketers
        const marketers = await Marketer.find({});
        console.log(`Found ${marketers.length} marketers`);

        let updated = 0;
        let skipped = 0;

        for (const marketer of marketers) {
            // Check if already has monthly fields
            if (marketer.monthlyReferrals !== undefined) {
                skipped++;
                continue;
            }

            // Add new fields
            marketer.monthlyReferrals = 0;
            marketer.lastMonthReset = new Date();

            if (!marketer.monthlyPerformanceHistory) {
                marketer.monthlyPerformanceHistory = [];
            }

            await marketer.save();
            updated++;

            if (updated % 10 === 0) {
                console.log(`Progress: ${updated}/${marketers.length}`);
            }
        }

        console.log(`\n✅ Migration complete!`);
        console.log(`   Updated: ${updated} marketers`);
        console.log(`   Skipped: ${skipped} marketers (already migrated)`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Migration failed:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
}

addMonthlyTracking();
