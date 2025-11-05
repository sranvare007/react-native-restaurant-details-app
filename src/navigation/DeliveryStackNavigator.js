import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Delivery from '../components/Delivery';
import RestaurantDetails from '../components/RestaurantDetails';

const Stack = createNativeStackNavigator();

/**
 * Delivery stack navigator
 * Handles navigation between delivery list and restaurant details
 */
export default function DeliveryStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="DeliveryList" component={Delivery} />
      <Stack.Screen name="RestaurantDetails" component={RestaurantDetails} />
    </Stack.Navigator>
  );
}
