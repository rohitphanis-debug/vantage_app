# 🔴 Enable Real-Time Cricket Data

Your Vantage app is currently showing DEMO data. To enable **real-time live cricket scores**, follow these simple steps:

---

## 🚀 Quick Setup (5 Minutes)

### Step 1: Get FREE Cricket API Key

1. **Go to CricAPI:** https://www.cricapi.com
2. **Click "Sign Up"** (top right)
3. **Create free account:**
   - Enter your email
   - Choose a password
   - Verify email

4. **Get your API key:**
   - After login, go to Dashboard
   - Copy your **API Key** (looks like: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

**Free Tier Includes:**
- ✅ 100 requests per day
- ✅ Live cricket scores
- ✅ Match schedules
- ✅ Player stats
- ✅ Enough for testing!

**Upgrade ($10-50/month) for:**
- More requests (1000-10000/day)
- Ball-by-ball commentary
- Historical data

---

### Step 2: Add API Key to Your App

1. **Open your project:**
   ```bash
   cd /Users/tm033/vantage-app
   ```

2. **Edit src/App.jsx:**
   ```bash
   open src/App.jsx
   ```

3. **Find line 22** (near the top):
   ```javascript
   const CRICKET_API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your API key
   ```

4. **Replace with your actual API key:**
   ```javascript
   const CRICKET_API_KEY = 'your-actual-api-key-from-cricapi';
   ```

5. **Save the file** (⌘+S or Ctrl+S)

---

### Step 3: Rebuild and Deploy

```bash
# From your project directory
cd /Users/tm033/vantage-app

# Rebuild the app
npm run build

# The app will now fetch REAL cricket data!
```

---

## 🎯 What Changes After Adding API Key

### Before (Demo Mode):
- 🟡 Shows "Demo Mode" badge
- 🟡 Static sample match (The Ashes)
- 🟡 Fake scores and stats
- 🟡 Banner saying "API Setup Required"

### After (Live Mode):
- 🟢 Shows "Live Action" badge  
- 🟢 REAL ongoing cricket matches
- 🟢 LIVE scores updating every 30 seconds
- 🟢 Actual match statistics
- 🟢 Real team names and venues
- 🟢 Auto-refresh feature active
- 🟢 No setup banner

---

## 📊 How Real-Time Data Works

Once you add the API key:

1. **Auto-fetch on load:**
   - App fetches current live matches
   - Shows the first active match

2. **Auto-refresh every 30 seconds:**
   - Scores update automatically
   - No manual refresh needed

3. **Refresh button:**
   - Click refresh icon in header
   - Manually fetches latest data

4. **Shows last update time:**
   - Displays when data was last fetched
   - Helps users know data is fresh

---

## 🔧 Testing Real-Time Data

### Test Locally:
```bash
npm run dev
```

Visit http://localhost:3000

### Check if it's working:
1. ✅ "Live Action" badge appears (not "Demo Mode")
2. ✅ Real match shows (not The Ashes sample)
3. ✅ Scores change when you refresh
4. ✅ "Last updated" time shows at bottom
5. ✅ No "API Setup Required" banner

### If still showing demo data:
- Double-check API key is correct (no extra spaces)
- Check browser console for errors (F12)
- Verify you saved App.jsx file
- Try rebuilding: `npm run build`

---

## 🌐 API Endpoints Used

Your app uses these CricAPI endpoints:

### Current Matches:
```
GET https://api.cricapi.com/v1/currentMatches?apikey=YOUR_KEY&offset=0
```

**Returns:**
- All ongoing cricket matches
- Test, ODI, T20, T10 matches
- Team names, scores, venue
- Match status (Live, Completed, Upcoming)

### Future Enhancements (Optional):

**Match Details:**
```
GET https://api.cricapi.com/v1/match_info?apikey=YOUR_KEY&id=MATCH_ID
```

**Ball-by-Ball:**
```
GET https://api.cricapi.com/v1/match_scorecard?apikey=YOUR_KEY&id=MATCH_ID
```

---

## 📈 API Usage Limits

### Free Tier (100 requests/day):
- Auto-refresh every 30 seconds = 2 requests/min
- 120 requests/hour
- **Use wisely!** Consider increasing refresh interval

### To reduce API calls:

**Option 1: Increase refresh interval**
Edit App.jsx line 335:
```javascript
// Change from 30 seconds to 60 seconds
const interval = setInterval(() => {
  fetchLiveMatches();
}, 60000); // Changed from 30000 to 60000
```

**Option 2: Manual refresh only**
Comment out auto-refresh:
```javascript
// const interval = setInterval(() => {
//   fetchLiveMatches();
// }, 30000);
```

Users click refresh button when they want updates.

---

## 🎨 Customizing Data Display

### Show multiple matches:
Currently shows first match only. To show multiple:

1. Modify `HeroScorecard` component to accept array
2. Map through matches
3. Create carousel or list view

### Add more stats:
API provides:
- Run rate
- Required run rate (for chase)
- Partnership details
- Recent overs
- Player statistics

Update `transformedData` object in `fetchLiveMatches()` function.

---

## 💡 Alternative Cricket APIs

If CricAPI doesn't work for you:

### 1. RapidAPI Cricket Live Scores
- URL: https://rapidapi.com/sportcontentapi/api/cricket-live-scores
- Free tier: 50 requests/day
- More detailed data

### 2. Cricbuzz Unofficial API
- Free but rate-limited
- No official API key needed
- Less reliable

### 3. SportRadar Cricket API
- Professional grade
- Expensive ($500+/month)
- Enterprise use only

---

## 🔒 Security Best Practices

### Don't commit API keys to Git:
```bash
# Add to .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
```

### Use environment variables:
Create `.env.local`:
```
VITE_CRICKET_API_KEY=your-api-key-here
```

Update App.jsx:
```javascript
const CRICKET_API_KEY = import.meta.env.VITE_CRICKET_API_KEY || 'YOUR_API_KEY_HERE';
```

### For production:
Add API key in hosting platform (Vercel, Netlify, etc.):
- Go to project settings
- Add environment variable
- Name: `VITE_CRICKET_API_KEY`
- Value: your actual API key

---

## 🆘 Troubleshooting

### "API key not configured" message still shows:
- Check if you replaced `'YOUR_API_KEY_HERE'` with actual key
- Ensure key is wrapped in quotes: `'your-key-here'`
- No extra spaces before/after key
- Saved App.jsx file

### "401 Unauthorized" error:
- API key is invalid
- Check you copied full key from CricAPI dashboard
- Try generating new key

### No matches showing:
- No live cricket matches at the moment!
- Cricket isn't 24/7 - check during match times
- India, Australia, England matches are most frequent

### Scores not updating:
- Check browser console for errors (F12)
- Verify API rate limit not exceeded
- Check network tab for failed requests

---

## 📞 Getting Help

### CricAPI Support:
- Email: support@cricapi.com
- Docs: https://www.cricapi.com/cricket-api-docs

### Your App Issues:
- Check browser console (F12) for errors
- Test API directly: https://api.cricapi.com/v1/currentMatches?apikey=YOUR_KEY
- Should return JSON with matches

---

## ✅ Checklist

Before deploying with real data:

- [ ] Created CricAPI account
- [ ] Got API key from dashboard
- [ ] Added key to `src/App.jsx` (line 22)
- [ ] Saved the file
- [ ] Tested locally (`npm run dev`)
- [ ] Verified "Live Action" badge shows
- [ ] Checked real matches appear
- [ ] Confirmed scores update on refresh
- [ ] No "API Setup Required" banner
- [ ] Ready to deploy publicly!

---

## 🚀 Next: Deploy Your App

Once real-time data is working locally, deploy it:

### Option 1: Using Netlify
```bash
cd /Users/tm033/vantage-app
npm run build
netlify deploy --prod --dir=dist
```

### Option 2: Using Vercel
```bash
cd /Users/tm033/vantage-app
npm run build
mkdir -p .vercel/output
cp -r dist .vercel/output/static
vercel --prebuilt --prod
```

### Option 3: Using Script
```bash
./update-live-site.sh
```

---

## 🎉 You're Ready!

Once you add the API key:
- ✅ Real-time cricket scores
- ✅ Auto-updating every 30 seconds
- ✅ Professional sports analytics platform
- ✅ Ready for actual users!

**Go get that API key and make it live! 🏏**

---

**CricAPI Signup:** https://www.cricapi.com  
**Your App:** http://localhost:8080 (currently running)  
**Questions?** Check browser console or CricAPI docs


