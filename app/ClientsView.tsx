import React from 'react';
import { useRouter } from 'expo-router'; // Only if using Expo Router

import { TouchableOpacity, View, Text} from 'react-native';

export default function ClientView() {
            const router = useRouter();
    
return (
    < View style={{
        backgroundColor: "#0E535B",
        height: 1000,
    }}>
        <View style={{
            marginTop: 30,
            width: 400,
            height: 500,
            backgroundColor: "#D9D9D9",
            marginLeft: "auto",
            marginRight: "auto",
            borderRadius: 20,
        }}>

        </View>
       <View style={{
        flexDirection: 'row', // Align buttons side by side
        marginTop: 30,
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
            Download
          </Text>
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.push("/client")}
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