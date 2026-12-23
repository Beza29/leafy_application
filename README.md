# 🌿 Leafy — plant shop mobile app

Leafy is a plant shop app built with **React Native** and **Expo**. You can browse plants, save favourites, fill a cart, check out, follow your orders and take care of the plants you own. It was built step by step as a mobile development course project (labs 2 to 4, plus extra features).

> Payments are a **demo**: nothing real is charged, and only the card brand and the last 4 digits are stored.

## Author

Bezawit Asrat Ayalew

## Author

Bezawit Asrat Ayalew

## Screenshots

| Onboarding | Welcome | Login |
|:--:|:--:|:--:|
| <img src="screenshots/01-onboarding.jpg" width="220"> | <img src="screenshots/02-welcome.jpg" width="220"> | <img src="screenshots/03-login.jpg" width="220"> |

| Home | Plant details | Favorites |
|:--:|:--:|:--:|
| <img src="screenshots/04-home.jpg" width="220"> | <img src="screenshots/05-plant-details.jpg" width="220"> | <img src="screenshots/06-favorites.jpg" width="220"> |

| Cart | Checkout | My orders |
|:--:|:--:|:--:|
| <img src="screenshots/07-cart.jpg" width="220"> | <img src="screenshots/08-checkout.jpg" width="220"> | <img src="screenshots/09-orders.jpg" width="220"> |

| Order tracking | My garden | Watering reminders |
|:--:|:--:|:--:|
| <img src="screenshots/10-order-tracking.jpg" width="220"> | <img src="screenshots/11-garden.jpg" width="220"> | <img src="screenshots/12-reminders.jpg" width="220"> |

| Profile |
|:--:|
| <img src="screenshots/13-profile.jpg" width="220"> |

## Features

- **Onboarding** with three slides and floating info cards, then login / account creation
- **Authentication**: salted SHA-256 password hashing, session restored when the app opens
- **Home and search**: category chips, text search (name and description), sort by price
- **Plant details**: facts, description, care advice, reviews, quantity selector
- **Favorites and cart**, saved separately for each account, with promo codes (`LEAFY10`, `SPRING20`)
- **Checkout** with a delivery address and a payment card, then **My orders** with a status timeline (Processing → Shipped → Delivered)
- **Delivery addresses** and **payment methods** (add, edit, delete, default)
- **My garden**: plants you ordered, watering progress, "Water all", link to a **care guide** for each plant
- **Watering reminders** shown inside the app
- **Profile**: edit your name, stats, help and support with an FAQ

## Tech

- React Native, Expo (SDK 58) and Expo Router (file-based navigation, protected routes)
- React hooks, Context API for the auth and shop state
- AsyncStorage for local persistence, `expo-crypto` for hashing, `expo-haptics` for feedback
- Pure functions in `utils/`, tested with plain Node scripts

## Project structure

```
app/          routes (Expo Router)
screens/      one folder per screen
components/   reusable UI components
context/      AuthContext, ShopContext
hooks/        usePlants, usePlantFilters, useGarden, ...
services/     storage and data access
utils/        pure logic (cart, orders, cards, reminders, garden, ...)
data/         plants.json, FAQ, care guides
constants/    theme (colors, spacing, fonts)
```

## Run it

You need Node.js and the **Expo Go** app on your phone.

```bash
npm install
npx expo start -c
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone).
