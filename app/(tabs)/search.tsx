import CustomButton from '@/components/CustomButton'
import seed from '@/lib/seed'
import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Search = () => {
  return (
    <SafeAreaView>
      <Text>Search</Text>

      <CustomButton
        title="Seed"
        onPress={() => seed().catch(console.error)}
      />


    </SafeAreaView>
  )
}

export default Search