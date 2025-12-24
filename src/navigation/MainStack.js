import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importing Screens
import HomeScreen from '@screens/Main/HomeScreen';

const { Navigator, Screen } = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name='HomeScreen' component={HomeScreen} />
    </Navigator>
  );
}
