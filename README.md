# 🩺 VitalTrack: IoT Health Monitoring System

An IoT health monitoring system that combines **Arduino-based sensors** with a **full-stack web application**. The sensors measure **heart rate, blood oxygen (SpO₂) and body temperature** and send the readings over Wi-Fi to the website, where users can sign up, log in and follow their vitals and trends on an interactive dashboard. Vitals such as sleep can also be added manually.

![VitalTrack home page](docs/screenshots/home.png)

> Bachelor's degree final project.
<!-- TODO: add your university, department and year, e.g. "Bachelor's final project – Computer Science, XYZ University, 2026" -->

---

## ✨ Features

- 🔐 **User authentication**: sign up, log in and protected routes (middleware)
- 📊 **Dashboard** with the latest readings:
  - ❤️ Heart rate
  - 🫁 Blood oxygen (SpO₂)
  - 🌡️ Body temperature
  - 😴 Sleep
- 📈 **Trend charts**: heart rate trend, temperature trend and a weekly overview of all vitals
- ➕ **Add vitals** manually through a form
- 📡 **Live sensor data**: an ESP microcontroller sends readings from the sensors straight to the `/api/sensorData` endpoint over Wi-Fi
- 📱 Responsive, modern UI

## 🏗️ How It Works

```
 MAX30102 (heart rate + SpO₂) ─┐
                               ├─► ESP board ──Wi-Fi / HTTP──► /api/sensorData ──► MongoDB ──► Dashboard
 DS18B20 (temperature) ────────┘    (Arduino)                  (Next.js API)       (Prisma)     (charts)
```

1. The sensors take measurements from the user.
2. The ESP board (programmed with Arduino) reads the sensors and sends the data to the website's API over Wi-Fi.
3. The API saves each reading to MongoDB through Prisma.
4. The dashboard shows the latest values and trend charts.

## 🔧 Hardware

| Component | Purpose | Connection |
|---|---|---|
| ESP board (Wi-Fi microcontroller) | Reads the sensors and sends data to the website | — |
| MAX30102 | Heart rate and blood oxygen (SpO₂) | I²C (SDA, SCL) |
| DS18B20 | Body temperature | 1-Wire (GPIO data pin) |

<p align="center">
  <img src="docs/hardware/hardware-diagram.jpg" alt="Hardware diagram" width="380">
  <img src="docs/hardware/prototype.jpg" alt="Prototype" width="380">
</p>

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Hardware | ESP microcontroller (Arduino), MAX30102, DS18B20 |
| Framework | [Next.js](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Database | MongoDB (Atlas) |
| ORM | [Prisma](https://www.prisma.io/) |
| Authentication | FullAuth |
| Styling | Tailwind CSS, shadcn/ui |
| Charts | shadcn/ui charts |
| Tooling | ESLint, Prettier, Docker |

## 📸 Screenshots

**Dashboard**

![Dashboard](docs/screenshots/dashboard.jpg)

**Trend charts**

<p align="center">
  <img src="docs/screenshots/heart-rate-trend.jpg" alt="Heart rate trend" width="420">
  <img src="docs/screenshots/temperature-trend.jpg" alt="Temperature trend" width="420">
</p>

**Features section**

![Features](docs/screenshots/features.png)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- A MongoDB database (for example a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/abdrahmaneraya/health-monitoring-website.git
cd health-monitoring-website

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env
#    then open .env and fill in your own values

# 4. Generate the Prisma client
npx prisma generate

# 5. Start the development server
npm run dev
```

Then open **http://localhost:3000** in your browser.

### Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | MongoDB connection string |
| `NEXT_PUBLIC_FULLAUTH_URL` | Base URL of the app (e.g. `http://localhost:3000`) |
| `FULLAUTH_SECRET` | A long random secret used to sign sessions |

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

> ⚠️ Never commit your real `.env` file. Only `.env.example` belongs in the repository.

## 📁 Project Structure

```
├── docs/                    # Screenshots and hardware images
├── prisma/
│   └── schema.prisma        # Database models
├── public/
│   └── images/              # Static images
└── src/
    ├── app/
    │   ├── api/             # API routes (auth, vitals, trends, sensor data)
    │   ├── dashboard/       # Dashboard page
    │   ├── login/           # Login page
    │   └── signup/          # Sign-up page
    ├── components/
    │   ├── cards/           # Latest vital cards
    │   ├── charts/          # Trend charts
    │   └── ui/              # Reusable UI components
    ├── lib/                 # Helpers
    ├── server/db.ts         # Prisma database client
    ├── middleware.ts        # Route protection
    └── types/               # TypeScript types
```

## 🔌 API Endpoints

| Endpoint | Purpose |
|---|---|
| `/api/signup` | Register a new user |
| `/api/auth/[...fullauth]` | Authentication |
| `/api/saveVitals` | Save a new vitals record |
| `/api/sensorData` | Receive sensor readings |
| `/api/getLatestHeartRate` | Latest heart rate |
| `/api/getLatestSP` | Latest SpO₂ |
| `/api/getLatestTemperature` | Latest temperature |
| `/api/getLatetSleep` | Latest sleep data |
| `/api/getHeartRateTrend` | Heart rate history |
| `/api/getTemperatureTrend` | Temperature history |
| `/api/getAllVitalsTrend` | Weekly trend of all vitals |

## 📄 Report

<!-- TODO: if your university allows it, add the PDF to docs/ and uncomment:
The full project report is available here: [docs/report.pdf](docs/report.pdf)
-->

## 👤 Author

**Abdrahman Eraya**
- GitHub: [@abdrahmaneraya](https://github.com/abdrahmaneraya)
<!-- - LinkedIn: add your LinkedIn link here -->
