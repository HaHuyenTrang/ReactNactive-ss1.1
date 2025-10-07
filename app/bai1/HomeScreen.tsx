import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function HomeScreen() {
    return (
        <View>
            <Text>HomeScreen</Text>
            <Text style={styles.textWC}>Chào mừng bạn quay trở lại</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    textWC: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'red'
    }

})