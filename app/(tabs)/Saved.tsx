import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Saved = () => {
  return (
    <SafeAreaView className='flex-1 items-center justify-center'>
      <Text className='text-5xl font-bold text-purple-500'>Saved</Text>
    </SafeAreaView>
  )
}

export default Saved