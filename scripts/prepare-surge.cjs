const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '../dist');
const indexPath = path.join(distDir, 'index.html');
const fallbackPath = path.join(distDir, '200.html');
const cnamePath = path.join(distDir, 'CNAME');
const domain = process.env.SURGE_DOMAIN || 'auracommunityact.me';

console.log('⚡ Preparing build for Surge.sh deployment...');

if (!fs.existsSync(distDir)) {
  console.error('❌ Error: dist directory does not exist. Run "npm run build" first.');
  process.exit(1);
}

if (!fs.existsSync(indexPath)) {
  console.error('❌ Error: dist/index.html does not exist.');
  process.exit(1);
}

// 1. Create 200.html for Surge Single Page Application (SPA) routing
fs.copyFileSync(indexPath, fallbackPath);
console.log('✅ Created dist/200.html (SPA client-side routing fallback)');

// 2. Ensure CNAME file is present
fs.writeFileSync(cnamePath, domain.trim() + '\n', 'utf8');
console.log(`✅ Set dist/CNAME to: ${domain}`);

// 3. Preserve hidden .well-known directory (e.g. Discord HTTPS domain verification)
const publicWellKnown = path.resolve(__dirname, '../public/.well-known');
const distWellKnown = path.join(distDir, '.well-known');
if (fs.existsSync(publicWellKnown)) {
  fs.cpSync(publicWellKnown, distWellKnown, { recursive: true, force: true });
  console.log('✅ Preserved dist/.well-known/ directory');
}

// 4. Ensure .surgeignore explicitly includes .well-known so Surge.sh does not skip dotfiles
const surgeIgnorePath = path.join(distDir, '.surgeignore');
fs.writeFileSync(surgeIgnorePath, '!.well-known\n!.well-known/*\n', 'utf8');
console.log('✅ Configured dist/.surgeignore to include .well-known');

console.log(`🚀 Build successfully prepared for https://${domain}`);
