#!/usr/bin/env node

/**
 * Script to switch between Partner A and Partner B themes
 * Updates both the theme config and globals.css
 */

const fs = require('fs');
const path = require('path');

// Get partner from command line argument
const partner = process.argv[2];

if (!partner || !['PartnerA', 'PartnerB'].includes(partner)) {
  console.error('❌ Usage: node scripts/switch-partner.js [PartnerA|PartnerB]');
  process.exit(1);
}

const partnerLower = partner === 'PartnerA' ? 'partnerA' : 'partnerB';
const suffix = partner === 'PartnerA' ? 'a' : 'b';

// File paths
const themeConfigPath = path.join(__dirname, '../src/config/theme.ts');
const globalsCssPath = path.join(__dirname, '../src/app/globals.css');

try {
  // Update theme.ts
  let themeConfig = fs.readFileSync(themeConfigPath, 'utf8');
  themeConfig = themeConfig.replace(
    /export const ACTIVE_PARTNER = ['"]Partner[AB]['"]/,
    `export const ACTIVE_PARTNER = '${partner}'`
  );
  fs.writeFileSync(themeConfigPath, themeConfig);
  console.log(`✅ Updated theme config to ${partner}`);

  // Update globals.css - import line
  let globalsCss = fs.readFileSync(globalsCssPath, 'utf8');
  globalsCss = globalsCss.replace(
    /@import "\.\.\/tokens\/partner[AB]\.css";/,
    `@import "../tokens/${partnerLower}.css";`
  );

  // Update globals.css - CSS variable references
  globalsCss = globalsCss.replace(
    /var\(--color-([a-z-]+)-partner-[ab]\)/g,
    `var(--color-$1-partner-${suffix})`
  );

  fs.writeFileSync(globalsCssPath, globalsCss);
  console.log(`✅ Updated globals.css to import ${partnerLower}.css`);

  console.log(`\n🎨 Theme switched to ${partner}!`);
  console.log(`\n💡 Run 'npm run dev:clean' to see the changes`);

} catch (error) {
  console.error('❌ Error switching partner:', error.message);
  process.exit(1);
}
