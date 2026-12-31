// Runs an older test against the Home that's kept for when the new one can't load:
//   node -r ./tests/classic-home.cjs tests/home.mjs
// The new Home's own tests are in tests/new-home.mjs.
const {chromium}=require('playwright'),launch=chromium.launch.bind(chromium);
const block=c=>c.route('**/home-dynamic/mount.mjs',r=>r.abort());
chromium.launch=async(...a)=>{const b=await launch(...a),context=b.newContext.bind(b),page=b.newPage.bind(b);
 b.newContext=async(...o)=>{const c=await context(...o);await block(c);return c};
 b.newPage=async(...o)=>{const p=await page(...o);await block(p);return p};
 return b};
