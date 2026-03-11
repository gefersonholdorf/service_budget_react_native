import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { BudgetsPage } from "./src/pages/budgets-page";
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BudgetDetailtPage } from './src/pages/budget-detail-page';
import { BudgetCreatePage } from './src/pages/budget-create-page';
import { BudgetEditPage } from './src/pages/budget-edit-page';

export type RootStackParamsList = {
  Home: undefined,
  BudgetDetail: {
    id: string
  },
  BudgetCreate: undefined,
  BudgetEdit: {
    id: string
  }
}

const Stack = createStackNavigator<RootStackParamsList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={BudgetsPage} />
            <Stack.Screen name='BudgetDetail' options={{}} component={BudgetDetailtPage} />
            <Stack.Screen name='BudgetCreate' component={BudgetCreatePage} />
            <Stack.Screen name='BudgetEdit' component={BudgetEditPage} />
          </Stack.Navigator>
        </NavigationContainer>
      </BottomSheetModalProvider>
    </GestureHandlerRootView >
  );
}
