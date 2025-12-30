import React from 'react'
import Home from './pages/Home'
import TakeNaap from './pages/TakeNaap'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { RootStackType } from './types/Types'
import ViewNaap from './pages/ViewNaap'
import Edit from './pages/Edit'
const Stack = createNativeStackNavigator<RootStackType>()
const App = () => {
  return (
    
      <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown:false}} initialRouteName="Home">
          <Stack.Screen name='Home' component={Home} />
          <Stack.Screen name='TakeNaap' component={TakeNaap}/>
          <Stack.Screen name='ViewNaap' component={ViewNaap}/>
          <Stack.Screen name='Edit' component={Edit}/>
        </Stack.Navigator>
      </NavigationContainer>
  )
}

export default App