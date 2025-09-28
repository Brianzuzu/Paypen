import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config'; // Adjust if your config path differs

export default function Clientprofile() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/"); // Redirect to login (index.tsx)
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <View style={{ backgroundColor: "#D9D9D9", height: 1000 }}>
      <View style={{ marginTop: 30, alignItems: "center" }}>
        <Text style={{ fontFamily: "IrishGrover", fontSize: 35, color: "black" }}>
          Client's Profile
        </Text>
      </View>

      <View style={{
        marginTop: 25,
        width: 355,
        height: 250,
        backgroundColor: "#FFFFFF",
        marginLeft: "auto",
        marginRight: "auto",
        borderRadius: 20,
      }}>
        <View style={{
          marginTop: 10,
          backgroundColor: "#D9D9D9",
          width: 150,
          height: 150,
          marginLeft: "auto",
          marginRight: "auto",
          borderRadius: 75,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <FontAwesome name="user" size={60} color="#000" />
        </View>

        <View style={{ marginTop: 10, marginLeft: "auto", marginRight: "auto" }}>
          <Text style={{ fontFamily: "IrishGrover", fontSize: 20, color: "black" }}>Brian Mwichigi</Text>
          <Text style={{ fontFamily: "IrishGrover", fontSize: 20, color: "black" }}>0759221095</Text>
          <Text style={{ fontFamily: "IrishGrover", fontSize: 20, color: "black" }}>brianmwichigi@gmail.com</Text>
        </View>
      </View>

      <View style={{
        marginTop: 40,
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
      }}>
        <TouchableOpacity
          onPress={() => router.push("/CreatorsView")}
          style={{
            width: 100,
            height: 35,
            backgroundColor: "#1CE3F9",
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 20,
          }}
        >
          <Text style={{
            fontFamily: "IrishGrover",
            fontSize: 16,
            color: "black",
          }}>
            Edit
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLogout}
          style={{
            width: 100,
            height: 35,
            backgroundColor: "#FF4C4C",
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{
            fontFamily: "IrishGrover",
            fontSize: 16,
            color: "black",
          }}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
