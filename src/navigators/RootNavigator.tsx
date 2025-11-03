import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import ModulesNavigators from './ModulesNavigators';
import SelectClass from '../screens/SelectClass';
import SelectSubject from '../screens/SelectSubject';
import DoctorDetails from '../screens/DoctorDetails';
import AppointmentDetails from '../screens/AppointmentDetails';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const token = useSelector((state: RootState) => state.auth.token);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
       <>
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen name="DoctorDetails" component={DoctorDetails} />
          <Stack.Screen name="SelectSubject" component={SelectSubject} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
          <Stack.Screen name="AppointmentDetails" component={AppointmentDetails} />  

          
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
