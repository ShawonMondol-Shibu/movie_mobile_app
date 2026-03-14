import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Details = () => {
    const {id} = useLocalSearchParams();
  return (
    <SafeAreaView className='flex-1 bg-black items-center justify-center'>
      <Text className='text-5xl font-bold text-red-500'>Movie Details : {id}</Text>
    </SafeAreaView>
  )
}

export default Details