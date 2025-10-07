import { Stack } from 'expo-router'
import React from 'react'

export default function _layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "HomeScreen" }} />
            <Stack.Screen name="ProductListScreen" options={{ title: "Trang Danh sách sản phẩm" }} />
            <Stack.Screen name="ProductDetailScreen" options={{ title: "Trang chi tiết sản phẩm" }} />
        </Stack>
    )
}
