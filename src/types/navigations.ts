export type RootStackParamList = {
 
  Auth: undefined;
  Main: undefined; // ✅ Main is your TabNavigator
  DoctorDetails:any
};

export type AuthStackParamList = {
  Signup:undefined,
  Login: undefined;
  OtpVerify:any
  ForgotPassword:any,
  ResetPassword:any
};

export type TabParamList = {
  Home: undefined;
  Profile: undefined;
};
