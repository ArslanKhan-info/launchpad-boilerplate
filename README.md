# LaunchPad - React Native Expo Boilerplate

A comprehensive, production-ready React Native Expo boilerplate with modern architecture, internationalization, theming, and best practices built-in.

## 🚀 Features

### Core Features
- **📱 Cross-Platform**: iOS, Android, and Web support
- **🌍 Internationalization**: Full i18n support with RTL/LTR layouts
- **🎨 Theming**: Dark/Light theme support with context-based management
- **📊 State Management**: Redux Toolkit with TypeScript
- **🔄 Data Fetching**: TanStack Query (React Query) for server state
- **🔐 Security**: Secure storage for sensitive data
- **📱 Navigation**: React Navigation v7 with typed routes
- **🎯 TypeScript**: Full TypeScript support with strict configuration

### UI/UX Features
- **📐 Responsive Design**: Scaling utilities for different screen sizes
- **🔄 RTL Support**: Right-to-left language support
- **🎨 Custom Components**: Reusable UI components with consistent design
- **📱 Modern UI**: Clean, modern interface with smooth animations
- **🔍 Form Validation**: Built-in form handling and validation

### Developer Experience
- **📝 ESLint**: Code quality and consistency
- **🏗️ Architecture**: Well-structured, scalable codebase
- **📚 Documentation**: Comprehensive inline documentation
- **🧪 Testing Ready**: Setup for unit and integration testing
- **🔧 Development Tools**: Hot reload, debugging tools

## 🏗️ Project Structure

```
src/
├── assets/        # Images, icons, fonts, and other static assets
├── components/    # Reusable UI components
├── config/        # App configuration files
├── context/       # React Context providers (ThemeContext, etc.)
├── hooks/         # Custom React hooks
├── lang/          # i18n translation files
├── models/        # Data models and interfaces
├── navigation/    # Navigation configuration
├── redux/         # State management
├── screens/       # Screen components
├── styles/        # Global styles and themes
├── typings/       # Global TypeScript types
└── utils/         # Utility functions
```

## 🛠️ Tech Stack

- **Framework**: React Native with Expo SDK 53
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack Query (React Query)
- **Navigation**: React Navigation v7
- **Internationalization**: i18next
- **Styling**: StyleSheet with responsive scaling
- **Storage**: Expo Secure Store
- **Icons**: React Native SVG
- **Animations**: React Native Reanimated

## 📦 Dependencies

### Core Dependencies
- `expo` - Expo SDK
- `react` & `react-native` - Core framework
- `typescript` - Type safety
- `@reduxjs/toolkit` - State management
- `@tanstack/react-query` - Server state management
- `@react-navigation/native` - Navigation
- `i18next` & `react-i18next` - Internationalization
- `expo-secure-store` - Secure storage
- `react-native-svg` - SVG support

### UI Dependencies
- `@expo/vector-icons` - Icon library
- `react-native-modal` - Modal components
- `react-native-otp-entry` - OTP input
- `expo-blur` - Blur effects
- `expo-haptics` - Haptic feedback

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ArslanKhan-info/launchpad-boilerplate.git
   cd launchpad-boilerplate
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on specific platforms**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## 📱 Available Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint

## 🎨 Theming

The app supports both light and dark themes with automatic system preference detection:

```typescript
import { useTheme } from '@/context/ThemeContext';

const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();
  const colors = Colors[theme];
  
  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>Hello World</Text>
    </View>
  );
};
```

## 🌍 Internationalization

The app supports multiple languages with RTL support:

```typescript
import TextComp from '@/components/TextComp';

// Using translation keys
<TextComp text="WELCOME_MESSAGE" />

// With dynamic values
<TextComp text="HELLO_USER" values={{ name: user.name }} />
```

## 🔐 Security

Sensitive data is stored securely using Expo Secure Store:

```typescript
import { secureStorage } from '@/utils/secureStorage';

// Store data
await secureStorage.setItem('AUTH_TOKEN', token);

// Retrieve data
const token = await secureStorage.getItem('AUTH_TOKEN');
```

## 📊 State Management

The app uses Redux Toolkit for global state management:

```typescript
import { useSelector, useDispatch } from '@/redux/hooks';
import actions from '@/redux/actions';

const MyComponent = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  
  const handleLogin = () => {
    dispatch(actions.login(credentials));
  };
};
```

## 🔄 Data Fetching

TanStack Query is used for server state management:

```typescript
import { useQuery } from '@tanstack/react-query';

const MyComponent = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;
  
  return <UserList users={data} />;
};
```

## 🧪 Testing

The project is set up for testing with Jest and React Native Testing Library:

```bash
npm test
```

## 📱 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

### Web
```bash
expo build:web
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Arslan Khan**
- Email: alkabeer.info.co@gmail.com
- Phone: +91 6280000874
- GitHub: [@arslan-khan](https://github.com/ArslanKhan-info)
- Live Project: [Boilerplate Downloader](http://boiler-plate-downloader.s3-website-us-east-1.amazonaws.com/contact)

## 🙏 Acknowledgments

- Expo team for the amazing development platform
- React Native community for continuous improvements
- All contributors who help make this project better

## 📞 Support

If you have any questions or need help, feel free to reach out:

- Create an issue on GitHub
- Email: alkabeer.info.co@gmail.com
- Phone: +91 6280000874

---

⭐ If you found this project helpful, please give it a star on GitHub!
