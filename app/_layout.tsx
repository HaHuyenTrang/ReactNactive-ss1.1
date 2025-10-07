import { Stack } from 'expo-router'
import React from 'react'


export default function index() {
  return (
    <Stack>
      <Stack.Screen options={{ headerShown: false }} />
      <Stack.Screen name="bai3" />


    </Stack>
  )
}
