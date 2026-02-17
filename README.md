# Ghanti: Rastriya Swatantra Party Election Bell App

A vibrant, simple app to bring the energy and spirit of Nepal’s 2082 federal election campaign to everyone! 

This project is a React Native + Expo application created for the Rastriya Swatantra Party’s 2082 Election Campaign. Installing this app lets users celebrate and support the campaign in a joyful, uniquely Nepali way: by ringing a virtual ghanti (bell) – the Party’s election symbol.

---

## 📱 Features

- **Shake or Tap to Ring!**
  - Shake your phone/tab or simply tap anywhere on the screen to play a clear, festive bell sound
- **Instant Feedback:**
  - Get immediate audio feedback matching the spirit of festivity and activism
- **Nepal Election Camapign, 2082:**
  - Built specifically for the Rastriya Swatantra Party’s campaign, but fun for anyone who wants to show support
- **Expo-powered:**
  - Runs seamlessly on Android, iOS, and even the Web (via Expo)
- **No account or login required**
- **100% free and open source!**

---

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) LTS
- [Git](https://git-scm.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/):
  ```sh
  npm install -g expo-cli
  ```
- Android/iOS emulator or a physical device with [Expo Go app](https://expo.dev/client)

### 2. Clone the repository
```sh
git clone https://github.com/YOUR_GITHUB_USERNAME/ghanti.git
cd ghanti
```

### 3. Install dependencies
```sh
npm install
# or
yarn
```

### 4. Run the app
- Start the Expo development server:
  ```sh
  expo start
  ```
  This opens the Metro Bundler in your browser.
- **On your phone:**
  - Scan the QR code using the [Expo Go](https://expo.io/client) app (available on Google Play / App Store)
- **On an emulator:**
  - Press 'a' (for Android) or 'i' (for iOS) in the Metro Bundler browser window
- **On web:**
  - Press 'w' to launch in your browser

---

## 🎵 Usage
- **To play the bell sound:**
  - Just shake your phone, or
  - Tap anywhere on the screen
- Great for rallies, home celebrations, or to show digital support for RSP in Nepal 2082!

---

## 🎛️ Customization
- To use a different bell sound, replace the bell sound file in the `assets/` directory.
- You can also swap out images or theme colors for further personalization.

---

## 🤝 Contributing
Contributions, suggestions, and pull requests are warmly welcomed!

1. Fork this repo
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Create a new Pull Request

---

## 🙏 Credits
- Built by Rastriya Swatantra Party tech volunteers and open source contributors
- Inspired by Nepal’s vibrant democratic spirit

---

## 🛠️ Troubleshooting & FAQ

**Bell sound isn’t playing?**
- Make sure your device volume is up (ringer *and* media turns up sound on most phones)
- If running on iOS, your phone may require the silent/vibrate toggle *off* for sound to play
- If on Android and using Expo Go, sometimes permissions or sound profiles interfere; restart Expo Go/app
- On emulators: ensure audio is enabled and emulator isn’t muted
- On web: some browsers (Safari, mobile Chrome) restrict autoplaying sound until user interaction (tap once if needed)

**App won’t start, dependencies failing, or Metro stuck? Try:**
```sh
# Clear Metro cache
expo start -c
# OR clear everything for a fresh start
rm -rf node_modules
npm install
```
- On Windows: If `rm -rf` fails, use `rd /s /q node_modules` inside Command Prompt
- On macOS/Linux: Standard terminal commands above work

**Emulator or device not connecting?**
- Ensure your development PC and phone are on the same WiFi network
- Expo Go sometimes needs to be fully closed/reopened after project restarts
- Try switching the Expo QR code menu to "Tunnel" connection mode for less WiFi/firewall hassle
- Relaunch Metro Bundler (`expo start`) and re-scan QR

**Upgrade/permission issues (Android/iOS)?**
- If you upgraded Node, Expo, or React Native, consider deleting `package-lock.json`/`yarn.lock` and reinstalling all packages
- Expo CLI FAQ: https://docs.expo.dev/troubleshooting/common-issues/

For other issues or help, please open an issue or see Expo troubleshooting docs.

---

## 📜 License
MIT License. See [`LICENSE`](./LICENSE).

---

### 🇳🇵 Jay Nepal! Jay Swatantra!