const fs = require('fs');
const https = require('https');
const { execSync } = require('child_process');

const siteId = '2535a4d9-1af0-442f-90d6-ff31637b83da';
const token = process.env.NETLIFY_AUTH_TOKEN || 'nfp_n5o3UqGqA48eXGEYchg796dp3CUTqiSNe158';

console.log('⚡ Deploying Aura Community Act to Netlify...');

// 1. Build
execSync('npm run build', { stdio: 'inherit' });

// 2. Ensure 200.html exists for SPA fallback
if (fs.existsSync('dist/index.html')) {
  fs.copyFileSync('dist/index.html', 'dist/200.html');
}

// 3. Zip dist directory
execSync('python3 scripts/zip-dist.py', { stdio: 'inherit' });

// 4. Upload to Netlify
const zipData = fs.readFileSync('deploy.zip');

const options = {
  hostname: 'api.netlify.com',
  port: 443,
  path: `/api/v1/sites/${siteId}/deploys`,
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/zip',
    'Content-Length': zipData.length
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (d) => body += d);
  res.on('end', () => {
    if (fs.existsSync('deploy.zip')) {
      fs.unlinkSync('deploy.zip');
    }
    try {
      const data = JSON.parse(body);
      if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
        console.log('✅ Deploy Successful!');
        console.log('🌐 Live Public URL:', data.ssl_url || 'https://auracommunityact.netlify.app');
      } else {
        console.error(`❌ Netlify API Error (${res.statusCode}):`, data.message || body);
        process.exit(1);
      }
    } catch {
      console.log(body);
    }
  });
});

req.on('error', (e) => {
  console.error('❌ Deploy Error:', e);
});

req.write(zipData);
req.end();
