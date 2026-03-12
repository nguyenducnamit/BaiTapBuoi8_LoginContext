import React, { createContext, useState, useContext } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// ĐÃ SỬA LỖI TÊN THƯ VIỆN Ở DÒNG NÀY:
import { Ionicons } from '@expo/vector-icons'; 
import { StatusBar } from 'expo-status-bar';

// ==========================================
// 1. TẠO CONTEXT (Lưu trạng thái đăng nhập)
// ==========================================
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mặc định chưa đăng nhập

  return (
    <AppContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {children}
    </AppContext.Provider>
  );
};

// ==========================================
// 2. MÀN HÌNH AUTHENTICATION
// ==========================================
function SignInScreen() {
  const { setIsLoggedIn } = useContext(AppContext);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.authContent}>
        <Text style={styles.title}>Sign In</Text>
        
        <Text style={styles.label}>Email ID</Text>
        <TextInput style={styles.input} placeholder="Enter your email here!" />
        
        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} placeholder="Enter your password here!" secureTextEntry />
        
        <Text style={styles.forgotPass}>For got password?</Text>

        <TouchableOpacity 
          style={styles.signInBtn}
          onPress={() => setIsLoggedIn(true)}
        >
          <Text style={styles.signInBtnText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ==========================================
// 3. CÁC MÀN HÌNH MAIN TAB
// ==========================================
function ExplorerScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerContent}>
        <Text style={styles.title}>Explorer</Text>
        <Text>Giao diện trang chủ sẽ nằm ở đây</Text>
      </View>
    </SafeAreaView>
  );
}

function ProfileScreen() {
  const { setIsLoggedIn } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}></View>
      <View style={styles.centerContent}>
        <Text style={styles.profileName}>Hung Nguyen</Text>
        <Text style={styles.profileJob}>Mobile developer</Text>
        <Text style={styles.profileDesc}>
          I have above 5 years of experience in native mobile apps development, now i am learning React Native
        </Text>

        <TouchableOpacity 
          style={styles.signOutBtn}
          onPress={() => setIsLoggedIn(false)}
        >
          <Text style={styles.signOutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ==========================================
// 4. CẤU HÌNH NAVIGATION
// ==========================================
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName = route.name === 'Explorer' ? 'compass-outline' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#f39c12',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Explorer" component={ExplorerScreen} />
      <Tab.Screen name="Account" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AppNavigation() {
  const { isLoggedIn } = useContext(AppContext);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <Stack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Stack.Screen name="SignIn" component={SignInScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==========================================
// 5. ROOT APP
// ==========================================
export default function App() {
  return (
    <AppProvider>
      <AppNavigation />
      <StatusBar style="auto" />
    </AppProvider>
  );
}

// ==========================================
// STYLESHEET
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centerContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  authContent: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  label: { fontSize: 14, color: '#333', marginBottom: 5, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 15, backgroundColor: '#f9f9f9' },
  forgotPass: { textAlign: 'right', color: '#f39c12', marginBottom: 30, fontWeight: '600' },
  signInBtn: { backgroundColor: '#f39c12', padding: 15, borderRadius: 5, alignItems: 'center' },
  signInBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  profileHeader: { height: 150, backgroundColor: '#00d2ff', width: '100%' },
  profileName: { fontSize: 22, fontWeight: 'bold', color: '#666', marginTop: 20 },
  profileJob: { fontSize: 16, color: '#00d2ff', marginBottom: 10 },
  profileDesc: { textAlign: 'center', color: '#888', marginBottom: 30, paddingHorizontal: 20 },
  signOutBtn: { backgroundColor: '#f39c12', padding: 10, paddingHorizontal: 30, borderRadius: 5 },
  signOutBtnText: { color: '#fff', fontWeight: 'bold' },
});