import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
//import { SafeAreaView } from 'react-native-safe-area-context'

export default function index() {
  return (

    
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center"}}>

      <Link href={"/notifications"}>Feed screen in tabs</Link>

      
    </View>
  
  )
}