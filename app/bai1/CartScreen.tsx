import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function CartScreen() {
    return (
        <View>
            <Text>CartScreen</Text>
            <Text style={styles.textCart}>Giỏ hàng</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    textCart: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'green'
    }
})