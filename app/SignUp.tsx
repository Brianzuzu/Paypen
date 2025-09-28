import { Picker } from "@react-native-picker/picker";
import { useRouter } from 'expo-router';
import React, { useState } from "react";
import {
  StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, Alert,
} from "react-native";
import { auth, db } from "../firebase/config";
import { createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function SignUp() {
  const router = useRouter();
  const [selectOption, setSelectOption] = useState("Select...");
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!username || !phoneNumber || !email || !password || !confirmPassword || selectOption === "Select...") {
      Alert.alert("Error", "Please fill out all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const existingMethods = await fetchSignInMethodsForEmail(auth, email);
      if (existingMethods.length > 0) {
        setLoading(false);
        Alert.alert("Error", "Email is already in use.");
        return;
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      await setDoc(doc(db, "users", uid), {
        username,
        phoneNumber,
        email,
        userType: selectOption,
        createdAt: new Date(),
      });

      setLoading(false);
      Alert.alert("Success", "Account created!");
     router.replace("/");

    } catch (error: any) {
      setLoading(false);
      console.error("Signup error:", error);
      Alert.alert("Error", error.message || "Signup failed");
    }
  };

  return (
    <View style={{ backgroundColor: "#127580", height: 960 }}>
      {/* Title */}
      <View style={{ marginTop: 5, alignItems: "center" }}>
        <Text style={{ fontFamily: "IrishGrover", fontSize: 50, color: "white" }}>Paypen</Text>
      </View>

      {/* Subtitle */}
      <View style={{ marginTop: 4, alignItems: "center" }}>
        <Text style={{ fontFamily: "IrishGrover", fontSize: 35, color: "white" }}>Sign Up</Text>
        <View style={{ backgroundColor: "white", width: 100, height: 5, marginTop: 5 }} />
      </View>

      {/* Form */}
      <View style={{
        marginTop: 10,
        width: 350,
        height: 700,
        backgroundColor: "white",
        borderRadius: 35,
        marginLeft: 30,
        opacity: 0.5
      }}>
        <View style={{ paddingHorizontal: 20, flex: 1, justifyContent: "space-evenly" }}>
          <TextInput style={styles.input} placeholder="UserName" keyboardType="default" autoCapitalize="words" placeholderTextColor="black" value={username} onChangeText={setUsername} />
          <TextInput style={styles.input} placeholder="Phone Number" keyboardType="phone-pad" maxLength={10} placeholderTextColor="black" value={phoneNumber} onChangeText={setPhoneNumber} />
          <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" autoCapitalize="none" placeholderTextColor="black" value={email} onChangeText={setEmail} />
          <TextInput style={styles.input} placeholder="Password" secureTextEntry placeholderTextColor="black" value={password} onChangeText={setPassword} />
          <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry placeholderTextColor="black" value={confirmPassword} onChangeText={setConfirmPassword} />

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectOption}
              onValueChange={(itemValue) => setSelectOption(itemValue)}
              style={styles.picker}
              dropdownIconColor="#127580"
            >
              <Picker.Item label="Select user type..." value="Select..." />
              <Picker.Item label="Creator" value="creator" />
              <Picker.Item label="Client" value="client" />
            </Picker>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#127580" />
          ) : (
            <TouchableOpacity onPress={handleSignUp} style={styles.button}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: "IrishGrover",
    fontSize: 30,
    paddingHorizontal: 15,
    borderBottomWidth: 2,
    borderBottomColor: "#127580",
    color: "black"
  },
  pickerContainer: {
    borderBottomWidth: 2,
    borderBottomColor: "#127580",
  },
  picker: {
    fontSize: 30,
    fontFamily: "IrishGrover",
    color: "red",
  },
  button: {
    backgroundColor: "#127580",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    fontFamily: "IrishGrover",
    fontSize: 30,
    color: "black",
  },
});
