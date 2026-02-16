# Plant Friend

An interactive, meditative plant care simulation. Manage a virtual plant's health by balancing light, water, and heat in a cozy room environment, accompanied by an ambient piano soundscape.

![Plant Friend](plantfriend/room/room.png)

## How to Play

Drag your plant around the room and interact with the environment to keep it happy:

- **Window** - Open or close it to control natural light and airflow
- **Light switch** - Toggle the ceiling light for extra brightness
- **Sink** - Water your plant when it gets thirsty
- **Fan switch** - Cool things down when it gets too warm

Watch the status bars to track your plant's light, water, heat, and growth. Green means happy, yellow means caution, red means it needs attention.

The weather changes dynamically between sunny, cloudy, and rainy, each affecting the room conditions differently.

## Project Structure

```
plantfriend/            # Desktop web version
  index.html
  styles.css
  script.js
  audio/                # Sound effects and ambient melodies
  icons/                # UI status icons
  plant/                # Plant sprites
  pot/                  # Pot sprites
  room/                 # Room element sprites

plantfriend-mobile/     # Mobile app (Capacitor)
  www/                  # Web source (synced to native projects)
  ios/                  # iOS native project
  android/              # Android native project
```

## Running Locally

### Desktop (Web)

Open `plantfriend/index.html` in a browser.

### Mobile

Requires [Node.js](https://nodejs.org/) and [Capacitor CLI](https://capacitorjs.com/).

```bash
cd plantfriend-mobile
npm install
npx cap sync
```

**iOS** (requires Xcode):
```bash
npx cap open ios
```

**Android** (requires Android Studio):
```bash
npx cap open android
```

## Tech Stack

- Vanilla JavaScript with HTML5 Canvas
- [Pizzicato.js](https://alemangui.github.io/pizzicato/) for audio
- [Capacitor](https://capacitorjs.com/) for native mobile builds
