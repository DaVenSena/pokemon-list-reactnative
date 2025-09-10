# PT Pokémon App 🎮

A React Native mobile application developed with Expo that allows you to explore and visualize Pokémon information. The app includes authentication, paginated Pokémon listing, and a modern responsive grid interface.

## Technologies Used

- **React Native** with **Expo**
- **TypeScript** for static typing
- **React Query** for state management and data caching
- **Expo Router** for navigation
- **Pokémon API** for Pokémon data

## Key Features

- 🔐 **Authentication System**: Login with form validation
- 📱 **Responsive Interface**: Adaptive grid for different screen sizes
- 🔄 **Smart Pagination**: Infinite loading and normal pagination for Pokémon
- ⚡ **Optimized Caching**: React Query usage for better performance
- 🎨 **Modern UI**: Custom components with attractive design
- 📊 **State Management**: Robust handling of loading and error states

## Quick Start

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Project Structure

### `/app` - Navigation and Screens

- **`_layout.tsx`**: Root layout with Stack Navigator
- **`index.tsx`**: Splash/loading screen that redirects to login
- **`/(home)/`**: Authenticated screens group
  - **`_layout.tsx`**: Layout with Tab Navigator for main section
  - **`pokemonList.tsx`**: Main Pokémon list with grid view
- **`/auth/`**: Authentication screens group
  - **`login.tsx`**: Login form with validation

### `/components` - Reusable Components

- **`PokemonCard.tsx`**: Individual Pokémon card with image and data
- **`GridView.tsx`**: Responsive grid component for displaying Pokémon list
- **`CustomTextInput.tsx`**: Custom input with validation and error handling

### `/services` - Business Logic and APIs

- **`ApiService.ts`**: Base service for HTTP requests with error handling and timeout
- **`PokemonService.ts`**: Specific service for Pokémon API operations

### `/hooks` - Custom State Logic

- **`usePokemonQueries.ts`**: Hooks for Pokémon operations using React Query (infinite and normal pagination)

### `/types` - TypeScript Definitions

- **`pokemon.ts`**: Interfaces for Pokémon data
- **`api.ts`**: Types for API handling and errors
- **`forms.ts`**: Types for forms
- **`auth.ts`**: Types for authentication

### `/constants` - Application Constants

- **`Colors.ts`**: Application color palette
