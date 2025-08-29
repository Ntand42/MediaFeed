
#Mediafeed

MediaFeed is a mobile application built with **React Native (Expo)** and **TypeScript**.  
It provides a simple feed UI with posts, notifications, and utility helpers for time and money formatting.


## 🚀 Features
- 📄 Display a list of posts (`PostList`, `PostCard`)
- ⏰ Utility functions for handling time and deadlines (`time.ts`)
- 💰 Money formatting helpers (`money.ts`)
- 🔔 Notification handling via `expo-notifications


  ## 🛠️ Tech Stack
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vitest](https://vitest.dev/) for unit testing


#Install dependencies
npm install
#Start the App
npx expo start

#Run on your device
-On Android: Download the Expo Go app from the Play Store → scan the QR code → app will launch.
-On iOS: Download Expo Go from the App Store → scan the QR code with your camera → app will launch.
-On Emulator/Simulator: Press a (Android) or i (iOS) in the terminal to open on a simulator.

What to Do When It Runs
#Once the app starts:
-You’ll see the Media Feed screen with posts loaded from mock data (src/data/posts.ts).
-You can scroll through posts to view content.
-Each post is displayed using the PostCard component with title, description, and metadata.
-The app also demonstrates:
-Time calculations (e.g., deadlines, time differences)
-Money formatting utilities
-Push notification handling (via Expo Notifications – needs permissions enabled)
