import { Stack } from 'expo-router'
import React from 'react'

export default function ProductListScreen() {
    return (
        <Stack>
            <Stack.Screen options={{ title: "ProductListScreen" }} />
            <Stack.Screen options={{ title: "Trang Danh sách sản phẩm" }} />
        </Stack>
    )
}
