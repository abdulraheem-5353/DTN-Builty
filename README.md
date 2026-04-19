# DTN - ڈوگر ٹرانسپورٹ نیٹ ورک — Builty System
## Full Stack: Node.js + Express.js + MongoDB

---

## 📁 Project Structure

```
dtn-builty/
├── server.js           ← Backend (Express + MongoDB)
├── package.json
├── public/
│   ├── index.html      ← Frontend (Builty Form)
│   ├── DNT.css         ← Styling
│   └── DNT.js          ← Frontend Logic (API calls)
└── README.md
```

---

## ⚙️ Setup Instructions (Step by Step)

### Step 1 — Node.js Install karein
https://nodejs.org/ se download karein (LTS version)

### Step 2 — MongoDB Install karein

**Option A — Local MongoDB:**
- https://www.mongodb.com/try/download/community se download karein
- Install karein aur service start karein

**Option B — MongoDB Atlas (Cloud, Free):**
1. https://cloud.mongodb.com par account banayein
2. Free cluster banayein
3. `server.js` mein MONGO_URI update karein:
```js
const MONGO_URI = "mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/dtn_builty";
```

### Step 3 — Project folder mein jayein
```bash
cd dtn-builty
```

### Step 4 — Dependencies install karein
```bash
npm install
```

### Step 5 — Server start karein
```bash
npm start
```
Ya development mode ke liye (auto-restart):
```bash
npm run dev
```

### Step 6 — Browser mein kholein
```
http://localhost:3000
```

---

## 🔗 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/save-builty` | نئی بلٹی محفوظ کریں |
| GET | `/api/search?date=YYYY-MM-DD` | تاریخ سے تلاش کریں |
| GET | `/api/all-builtys` | تمام بلٹیاں دیکھیں |
| GET | `/api/builty/:id` | ایک بلٹی ID سے |
| DELETE | `/api/builty/:id` | بلٹی ڈیلیٹ کریں |

---

## ✅ Features
- بلٹی MongoDB میں save ہوتی ہے
- تاریخ سے search
- تمام بلٹیاں دیکھیں
- بلٹی delete کریں
- PNG image download
- Print support
