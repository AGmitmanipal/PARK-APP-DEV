import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Map as MapIcon, History, Calendar } from 'lucide-react-native';
import { theme } from '../theme';

// HOC for Suspense to prevent full app unmount on tab switch
const withSuspense = (Component) => (props) => (
    <React.Suspense fallback={
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
    }>
        <Component {...props} />
    </React.Suspense>
);

// Lazy load screens wrapped in Suspense
const LoginScreen = withSuspense(React.lazy(() => import('../screens/LoginScreen')));
const DashboardScreen = withSuspense(React.lazy(() => import('../screens/DashboardScreen')));
const MapScreen = withSuspense(React.lazy(() => import('../screens/MapScreen')));
const MyReservationsScreen = withSuspense(React.lazy(() => import('../screens/MyReservationsScreen')));
const PreBookingScreen = withSuspense(React.lazy(() => import('../screens/PreBookingScreen')));

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textSecondary,
                tabBarStyle: {
                    paddingBottom: 5,
                    height: 60,
                },
                headerShown: false,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <LayoutDashboard size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Map"
                component={MapScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MapIcon size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="PreBooking"
                component={PreBookingScreen}
                options={{
                    title: 'Book',
                    tabBarIcon: ({ color, size }) => (
                        <Calendar size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="MyReservations"
                component={MyReservationsScreen}
                options={{
                    title: 'Reservations',
                    tabBarIcon: ({ color, size }) => (
                        <History size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }
    return (
        <NavigationContainer>
            <React.Suspense fallback={
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            }>
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    {user ? (
                        <Stack.Screen name="Main" component={TabNavigator} />
                    ) : (
                        <Stack.Screen name="Auth" component={LoginScreen} />
                    )}
                </Stack.Navigator>
            </React.Suspense>
        </NavigationContainer>
    );
};

export default AppNavigator;
