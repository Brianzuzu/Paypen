import React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from 'expo-router'; // Only if using Expo Router


export default function ClientProfile() {
            const router = useRouter();

  return (
    <View style={{
        backgroundColor: "#0E535B",
        height: 1000,
    }}>
        <View style={{
            marginTop: 45,
            alignItems:"center"
        }}>
            <Text style={{
                fontFamily:"IrishGrover",
                fontSize: 30,
                color: "white"
            }}>
                Please Confirm Payment Of
                Ksh 2,000 to Brian Mwichigi
                Of 0759221095
            </Text>
        </View>
               <View style={{
                flexDirection: 'row', // Align buttons side by side
                marginTop: 50,
                justifyContent: 'center', // Center the buttons horizontally
              }}>
                {/* Resend Button */}
                <TouchableOpacity
                  onPress={() => router.push("/Confirm")}
                  style={{
                    width: 150,
                    height: 40,
                    backgroundColor: "#1CE3F9",
                    borderRadius: 20,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 20, // Space between buttons
                  }}
                >
                  <Text style={{
                    fontFamily: "IrishGrover",
                    fontSize: 20,
                    color: "black",
                  }}>
                    Confirm
                  </Text>
                </TouchableOpacity>
        
                {/* Back Button */}
                <TouchableOpacity
                  onPress={() => router.push("./ClientsView")}
                  style={{
                    width: 150,
                    height: 40,
                    backgroundColor: "#FF5C8D", // You can change this color
                    borderRadius: 20,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{
                    fontFamily: "IrishGrover",
                    fontSize: 20,
                    color: "black",
                  }}>
                    Back
                  </Text>
                </TouchableOpacity>
              </View>
    </View>
  )
  }