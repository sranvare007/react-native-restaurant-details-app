import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dining from '../components/Dining';
import RestaurantDetails from '../components/RestaurantDetails';

const Stack = createNativeStackNavigator();

/**
 * Dining stack navigator
 * Handles navigation between dining list and restaurant details
 */
export default function DiningStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="DiningList" component={Dining} />
      <Stack.Screen name="RestaurantDetails" component={RestaurantDetails} />
    </Stack.Navigator>
  );
}
