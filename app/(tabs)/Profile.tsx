import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Profile = () => {
  return (
    <SafeAreaView className='flex-1 items-center justify-center'>
      <Image source={{ uri: 'https://github.com/shawonmondol-shibu.png' }} style={{ width: 150, height: 150, borderRadius: 60, resizeMode: "cover" }} />
      <Text className='text-5xl font-bold '>Shawon Mondol</Text>
    </SafeAreaView>
  )
}

export default Profile

const styles = StyleSheet.create({})