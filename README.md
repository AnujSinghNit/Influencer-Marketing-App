# 📱 Influencer Marketing App

A React Native mobile app that simulates an influencer marketing platform. Browse influencers, view their profiles, explore campaign posts, search by name/location, and favorite influencers.

---

## ✨ Features

- **Influencer List** — Cards showing profile image, name, location, followers, and engagement rate
- **Influencer Detail** — Full profile with personal info and recent campaign posts
- **Search** — Filter influencers by name, username, city, or country in real-time
- **Favorites** — Star/unstar influencers; filter to view only favorites
- **Pull to Refresh** — Swipe down on the list to reload
- **Live API data** — Fetches from `randomuser.me` and `jsonplaceholder.typicode.com`

---

## 🗂️ Project Structure

```
InfluencerApp/
├── App.js                          # Root component
├── src/
│   ├── screens/
│   │   ├── InfluencerListScreen.js # Main list screen
│   │   └── InfluencerDetailScreen.js # Detail/profile screen
│   ├── components/
│   │   ├── InfluencerCard.js       # List card component
│   │   ├── SearchBar.js            # Search input
│   │   ├── CampaignPostCard.js     # Campaign post item
│   │   ├── LoadingSpinner.js       # Loading state
│   │   └── EmptyState.js           # Empty/error state
│   ├── hooks/
│   │   ├── useInfluencers.js       # Fetch influencer data
│   │   ├── usePosts.js             # Fetch campaign posts
│   │   └── useFavorites.js         # Manage favorites state
│   ├── context/
│   │   └── FavoritesContext.js     # Global favorites context
│   ├── navigation/
│   │   └── AppNavigator.js         # React Navigation stack
│   └── utils/
│       ├── theme.js                # Colors, spacing, radii
│       └── formatters.js           # Number & text helpers
├── package.json
├── app.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go app](https://expo.dev/client) on your phone **or** an Android/iOS simulator

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/InfluencerApp.git
cd InfluencerApp

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

### Running on a device

| Method | Command |
|--------|---------|
| Expo Go (physical device) | Scan QR code shown in terminal |
| Android Emulator | Press `a` in the terminal |
| iOS Simulator (macOS only) | Press `i` in the terminal |
| Web browser | Press `w` in the terminal |

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `expo` | React Native toolchain |
| `react-navigation/native` | Navigation container |
| `react-navigation/native-stack` | Stack navigator |
| `react-native-safe-area-context` | Safe area insets |
| `react-native-screens` | Native screen optimization |

---

## 🔌 APIs Used

- **[RandomUser.me](https://randomuser.me/api/?results=20)** — Profile images, names, locations, emails
- **[JSONPlaceholder](https://jsonplaceholder.typicode.com/posts)** — Simulated campaign/post data

---

## 📸 Screenshots

> Add screenshots or a screen recording here after running the app.

---

## 🛠️ Tech Stack

- React Native (via Expo)
- React Navigation v6
- Functional Components + Hooks (useState, useEffect, useContext, useMemo, useCallback)
- Context API for global state (Favorites)
- Custom hooks for data fetching and state logic
