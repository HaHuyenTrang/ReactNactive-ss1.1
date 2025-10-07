// import { View, Text, TextInput, Button } from "react-native";
// import { useState } from "react";
// import { router } from "expo-router";

// export default function Add() {
//     const [name, setName] = useState("");
//     const [price, setPrice] = useState("");

//     const handleAdd = () => {
//         if (!name || !price) {
//             alert("Vui lòng nhập đầy đủ thông tin");
//             return;
//         }

//         const saved = localStorage.getItem("products");
//         const products = saved ? JSON.parse(saved) : [];

//         const newProduct = {
//             id: Date.now(),
//             name,
//             price,
//         };

//         const updated = [...products, newProduct];
//         localStorage.setItem("products", JSON.stringify(updated));

//         alert("Thêm thành công!");
//         router.push("app/baitonghop/Product");
//     };

//     return (
//         <View style={{ padding: 20 }}>
//             <Text style={{ fontSize: 18 }}>Thêm sản phẩm</Text>
//             <TextInput
//                 placeholder="Tên sản phẩm"
//                 value={name}
//                 onChangeText={setName}
//                 style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
//             />
//             <TextInput
//                 placeholder="Giá"
//                 value={price}
//                 onChangeText={setPrice}
//                 keyboardType="numeric"
//                 style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
//             />
//             <Button title="Lưu" onPress={handleAdd} />
//         </View>
//     );
// }
