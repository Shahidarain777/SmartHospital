import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SelectClass from "../screens/SelectClass";

const Stack = createNativeStackNavigator();

const ModulesNavigators = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="SelectClass" component={SelectClass} />
    {/* <Stack.Screen name="Subjects" component={SubjectsScreen} />
    <Stack.Screen name="Videos" component={VideosScreen} /> */}
  </Stack.Navigator>
);

export default ModulesNavigators;
