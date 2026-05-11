# Cara Download & Setup ClipMind AI

## CARA 1: Download ZIP (Paling Mudah)

1. Buka browser -> kunjungi GitHub repository
2. Klik tombol hijau "Code"
3. Pilih "Download ZIP"
4. Extract ZIP ke folder
5. Buka terminal di folder tersebut
6. Jalankan:
```bash
cd clipmind-ai
npm install
npm run dev
```

---

## CARA 2: Clone dengan Git

### Install Git:
**Windows:** Download dari git-scm.com, install default settings
**Mac:** brew install git
**Linux:** sudo apt-get install git

### Clone:
```bash
git clone https://github.com/username/clipmind-ai.git
cd clipmind-ai
npm install
npm run dev
```

---

## SETUP LENGKAP DARI NOL

### 1. Install Node.js
- Buka nodejs.org
- Download versi LTS (Recommended)
- Install (Next -> Next -> Finish)
- Verifikasi di terminal:
```bash
node -v    # harus v18+ atau v20+
npm -v     # harus 9+
```

### 2. Download Project
Extract ZIP ke Documents/clipmind-ai

### 3. Install Dependencies
```bash
cd clipmind-ai
npm install
```
Tunggu 1-3 menit.

### 4. Jalankan
```bash
npm run dev
```

### 5. Buka Browser
http://localhost:3000

---

## Troubleshooting

npm tidak dikenali -> Install ulang Node.js, restart PC
Port 3000 dipakai -> npm run dev -- --port 3001
Module not found -> hapus node_modules, npm install ulang
