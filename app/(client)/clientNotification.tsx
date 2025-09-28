import React from 'react';
import { useRouter } from 'expo-router'; // Only if using Expo Router
import { Text, TouchableOpacity, View } from 'react-native';

export default function ClientNotification() {
        const router = useRouter();
  
return (
    <View style={{
        backgroundColor: "#7A9C9F",
        height: 1000,
    }}>
        <View style={{
            marginTop: 20,
            alignItems: "center",
         }}>
            <Text style={{
                fontFamily: "IrishGrover",
                fontSize: 30,
                color: "white",
            }}
            >Client's Notifications</Text>
        </View>
<View style={{ 
  backgroundColor: "#D9D9D9",
  width: 350,
  height: 150,
  marginRight: "auto",
  marginLeft: "auto",
  marginTop: 20,
  borderRadius: 15,
  padding: 10
}}>
<View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
  <View style={{
    backgroundColor: "#F5F5F5",
    width: 150,
    height: 100,
    borderRadius: 10,
  }} />

  <View style={{ flex: 1, marginLeft: 10, justifyContent: 'space-between' }}>
    <Text style={{
      fontFamily: "IrishGrover",
      fontSize: 16,
      color: "black",
    }}>
      Project sent by Brian Mwichigi of 0759221095 for Ksh 2,000 on 17th May 2025
    </Text>

    <View style={{ alignItems: 'flex-end', marginTop: 10 }}>
      <TouchableOpacity
        onPress={() => router.push("/ClientsView")}
        style={{
          width: 100,
          height: 35,
          backgroundColor: "#9CCCC8",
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
          View
        </Text>
      </TouchableOpacity>
    </View>
  </View>
</View>

  </View>
</View>

)
}