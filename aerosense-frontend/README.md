# AeroSense

AeroSense is an IoT-based indoor air quality monitoring system. This repository contains the frontend web application used to monitor multiple AeroSense devices and view air quality data from different rooms and locations.

## Features

* Monitor multiple AeroSense devices
* Assign custom names to devices
* View CO₂, PM2.5, PM10, temperature, and humidity
* View device online/offline status
* Monitor air quality status
* View air quality trends
* Device search
* Add local test devices without connecting to Bluetooth hardware
* Dark mode
* Responsive dashboard
* Configure per-device humidity-control thresholds in the dashboard prototype

## Requirements

* Node.js
* npm
* Git

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Enter the project folder:

```bash
cd airosense-frontend
```

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Build

To create a production build:

```bash
npm run build
```

For local development, the app defaults to `/`.
For a deployment under a subpath such as GitHub Pages or a reverse proxy, set the base path in a `.env` file:

```bash
VITE_BASE_PATH=/Aerosense
```

## Technologies

* React
* TypeScript
* Vite
* Tailwind CSS
* ESLint
* Lucide React
* Recharts

## Project Status

The current frontend is a browser-only prototype. From the Devices page, use
**Add test device** to create a local sample with a name and location; no
hardware or backend is needed. Sensor readings are synthetic. Device details,
renames, and humidity settings are saved in the current browser's local
storage and are not synced to another browser, a backend, or an ESP32.
Existing saved device data using the previous one-appliance settings is
migrated when loaded.

Humidity settings now represent one integrated system per device, with
separate low/high activation and humidifier/dehumidifier stop thresholds.
Initial prototype values are below 40% RH to start humidification, stop at
45% RH, start dehumidification above 60% RH, and stop at 55% RH. The 300-second
confirmation period, three consecutive readings, 10-minute minimum off-time,
and 120-minute maximum runtime are editable examples only. This UI does not
run the control state machine or operate appliances: appliance availability,
states, health, and operating mode remain unknown without device feedback.
Enabling the automatic policy only saves a local preference.

The humidity chart uses illustrative sample points, not historical device
readings. This repository does not include a backend API, database, ESP32
firmware, sensor-health telemetry, appliance feedback, or confirmed switching
hardware. Local control, fault handling, and hardware safety interlocks must be
implemented and tested on the ESP32 against the actual sensors and
appropriately rated, isolated hardware before appliances can be enabled. Do
not connect mains-powered appliances directly to ESP32 GPIO pins.

## Team

AeroSense Development Team
