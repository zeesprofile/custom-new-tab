# Custom New Tab

A beautiful, customizable Chrome New Tab extension featuring nature wallpapers, a live clock, weather information, Google search, and customizable website shortcuts.

## Features

- Beautiful nature-inspired wallpaper backgrounds.
- Dynamic greetings based on the time of day.
- Live digital clock and date.
- Integrated Google search.
- Default website shortcuts for Google, YouTube, GitHub, Gmail, and ChatGPT.
- Add, edit, and delete custom shortcuts.
- Built-in Mountain, Forest, and Beach wallpaper themes.
- Upload and manage custom wallpapers.
- Persistent wallpaper and shortcut settings.
- Weather information powered by Open-Meteo.
- Automatic and manual weather refresh.
- Responsive design.
- Modern glassmorphism interface.

## Installation

You can install this extension locally in Google Chrome without downloading anything from the Chrome Web Store.

1. Visit this repository on GitHub.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.
5. Open Google Chrome.
6. Navigate to `chrome://extensions`.
7. Enable **Developer mode**.
8. Click **Load unpacked**.
9. Select the `dist` folder inside the extracted project.
10. Open a new tab to enjoy Custom New Tab!

**Important:** Select the `dist` folder, not the main project folder.

## Development

If you want to modify the source code, you'll need Node.js installed.

Clone the repository:

```bash
git clone https://github.com/zeesprofile/custom-new-tab.git
cd custom-new-tab
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

The production extension will be generated inside the `dist` folder.

Run lint checks:

```bash
npm run lint
```

## Technologies Used

- React 19
- Vite 8
- JavaScript
- CSS
- Lucide React
- Chrome Extension Manifest V3
- Open-Meteo API
- IndexedDB
- LocalStorage

## Project Structure

```text
custom-new-tab/
├── dist/              # Ready-to-install production extension
├── public/            # Public assets and extension manifest
├── src/               # React source code
│   ├── components/    # Dashboard components
│   ├── assets/        # Images and assets
│   ├── App.jsx
│   └── ...
├── index.html
├── package.json
└── README.md
```

## Weather Information

Weather data is provided by the free [Open-Meteo API](https://open-meteo.com/).

Location access may be requested by your browser to provide local weather information.

## License

No license has currently been specified. All rights are reserved by the repository owner unless a license is added.
