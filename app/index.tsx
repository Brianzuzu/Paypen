import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config'; // make sure you export auth and db in config.js

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Please enter both email and password.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    // Get userType from Firestore
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const userType = userSnap.data().userType;

      if (userType === "creator") {
        router.push("/(creator)/creator");
      } else if (userType === "client") {
        router.push("/(client)/client");
      } else {
        Alert.alert("Error", "Unknown user type.");
      }
    } else {
      Alert.alert("Error", "User data not found.");
    }
  } catch (error) {
    if (error instanceof Error) {
      Alert.alert("Login Failed", error.message);
    } else {
      Alert.alert("Login Failed", "An unknown error occurred.");
    }
  }
};


  return (
    <View style={{ backgroundColor: "#127580", flex: 1 }}>
      {/* App Title */}
      <View style={{ marginTop: 20, marginHorizontal: 100, alignItems: "center" }}>
        <Text style={{ fontFamily: "IrishGrover", fontSize: 45, color: "white" }}>Paypen</Text>
      </View>

      {/* App Image */}
      <View style={{ marginTop: 15, alignItems: "center", justifyContent: "center" }}>
        <Image source={require('../assets/images/icon2.png')} style={{ width: 240, height: 210 }} resizeMode="contain" />
      </View>

      {/* Login Header */}
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: 40, fontFamily: "IrishGrover", color: "white" }}>Login</Text>
        <View style={{ width: 94, height: 5, backgroundColor: "white", marginTop: 2 }} />
      </View>

      {/* Login Form */}
      <View style={{
        marginTop: 10,
        width: 350,
        height: 450,
        backgroundColor: "white",
        marginLeft: 30,
        borderRadius: 39,
        opacity: 0.9,
        paddingTop: 40,
        alignItems: 'center',
      }}>
        {/* Email Input */}
        <View style={{ width: 300, height: 50, borderRadius: 15, backgroundColor: "#80C6CC", marginBottom: 30 }}>
          <TextInput
            style={{ height: '100%', color: "black", fontFamily: "IrishGrover", fontSize: 18, paddingHorizontal: 15 }}
            placeholder="Enter your email"
            placeholderTextColor="#444"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password Input */}
        <View style={{ width: 300, height: 50, borderRadius: 15, backgroundColor: "#80C6CC", marginBottom: 15 }}>
          <TextInput
            style={{ height: '100%', color: "black", fontFamily: "IrishGrover", fontSize: 18, paddingHorizontal: 15 }}
            placeholder="Enter your password"
            placeholderTextColor="#444"
            secureTextEntry
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Forgot Password */}
        <TouchableOpacity>
          <Text style={{ fontFamily: "IrishGrover", fontSize: 16, color: "#127580", marginBottom: 20 }}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity onPress={handleLogin} style={{
          backgroundColor: "#127580",
          paddingVertical: 10,
          paddingHorizontal: 40,
          borderRadius: 15,
          marginBottom: 15,
        }}>
          <Text style={{ color: "white", fontFamily: "IrishGrover", fontSize: 20 }}>Login</Text>
        </TouchableOpacity>

        {/* Create Account Link */}
        <TouchableOpacity onPress={() => router.push("./SignUp")}>
          <Text style={{ fontFamily: "IrishGrover", fontSize: 16, color: "#127580" }}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
