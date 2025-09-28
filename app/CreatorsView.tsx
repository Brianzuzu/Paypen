import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Linking,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function CreatorView() {
  const router = useRouter();
  const [uploads, setUploads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUploads = async () => {
      try {
        const q = query(collection(db, 'uploads'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setUploads(data);
      } catch (error: any) {
        Alert.alert('Error fetching uploads', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUploads();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#7A9C9F', paddingTop: 40 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Text
          style={{
            fontFamily: 'IrishGrover',
            fontSize: 30,
            color: 'white',
            textAlign: 'center',
            marginBottom: 10,
          }}
        >
          Uploaded Files
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="white" style={{ marginTop: 20 }} />
        ) : uploads.length === 0 ? (
          <Text style={{ textAlign: 'center', color: 'white', fontSize: 18 }}>
            No files uploaded yet.
          </Text>
        ) : (
          uploads.map((upload, index) => (
            <View
              key={upload.id}
              style={{
                backgroundColor: '#D9D9D9',
                borderRadius: 15,
                padding: 15,
                marginHorizontal: 20,
                marginTop: 10,
              }}
            >
              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                <Text style={{ fontWeight: 'bold' }}>Client:</Text> {upload.clientNumber}
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                <Text style={{ fontWeight: 'bold' }}>Phone:</Text> {upload.phoneNumber}
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 10 }}>
                <Text style={{ fontWeight: 'bold' }}>Amount:</Text> KES {upload.amount}
              </Text>

              {upload.fileURLs.map((url: string, fileIndex: number) => {
                const isImage = url.match(/\.(jpeg|jpg|png|gif)$/i);
                return isImage ? (
                  <Image
                    key={fileIndex}
                    source={{ uri: url }}
                    style={{
                      width: '100%',
                      height: 200,
                      borderRadius: 10,
                      marginBottom: 10,
                    }}
                    resizeMode="cover"
                  />
                ) : (
                  <TouchableOpacity
                    key={fileIndex}
                    onPress={() => Linking.openURL(url)}
                    style={{
                      backgroundColor: '#9CCCC8',
                      padding: 10,
                      borderRadius: 10,
                      marginBottom: 10,
                    }}
                  >
                    <Text style={{ color: 'black', textAlign: 'center' }}>
                      Open File {fileIndex + 1}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))
        )}
      </ScrollView>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => router.push('/creator')}
          style={{
            width: 150,
            height: 40,
            backgroundColor: '#1CE3F9',
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 20,
          }}
        >
          <Text
            style={{
              fontFamily: 'IrishGrover',
              fontSize: 20,
              color: 'black',
            }}
          >
            Resend
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/notification')}
          style={{
            width: 150,
            height: 40,
            backgroundColor: '#FF5C8D',
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontFamily: 'IrishGrover',
              fontSize: 20,
              color: 'black',
            }}
          >
            Back
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
