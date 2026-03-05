import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { NewsScreen } from '../screens/NewsScreen';
import { SportsInfoScreen } from '../screens/SportsInfoScreen';
import { SportDetailScreen } from '../screens/SportDetailScreen';
import { StadiumLocatorScreen } from '../screens/StadiumLocatorScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { EditProfileScreen } from '../screens/EditProfileScreen';
import { PublicProfileScreen } from '../screens/PublicProfileScreen';
import { AchievementsScreen } from '../screens/AchievementsScreen';
import { CompetitionsScreen } from '../screens/CompetitionsScreen';
import { EventFormScreen } from '../screens/EventFormScreen';
import { EventListScreen } from '../screens/EventListScreen';
import { GroupsScreen } from '../screens/GroupsScreen';
import { StoreScreen } from '../screens/StoreScreen';
import { ChatScreen } from '../screens/ChatScreen';
import { AIAssistantScreen } from '../screens/AIAssistantScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = (): JSX.Element => (
  <Stack.Navigator initialRouteName="Home">
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="News" component={NewsScreen} />
    <Stack.Screen name="SportsInfo" component={SportsInfoScreen} />
    <Stack.Screen name="SportDetail" component={SportDetailScreen} />
    <Stack.Screen name="StadiumLocator" component={StadiumLocatorScreen} />
    <Stack.Screen name="Profile" component={ProfileScreen} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    <Stack.Screen name="PublicProfile" component={PublicProfileScreen} />
    <Stack.Screen name="Achievements" component={AchievementsScreen} />
    <Stack.Screen name="Competitions" component={CompetitionsScreen} />
    <Stack.Screen name="EventForm" component={EventFormScreen} />
    <Stack.Screen name="EventList" component={EventListScreen} />
    <Stack.Screen name="Groups" component={GroupsScreen} />
    <Stack.Screen name="Store" component={StoreScreen} />
    <Stack.Screen name="Chat" component={ChatScreen} />
    <Stack.Screen name="AIAssistant" component={AIAssistantScreen} />
  </Stack.Navigator>
);
