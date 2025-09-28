import React, { useState } from 'react';
import { Buffer } from 'buffer';
if (typeof global.Buffer === 'undefined') global.Buffer = Buffer;
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity, Image, ScrollView, Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { supabase } from '../../supabaseClient'; // adjust path if needed
import * as FileSystem from 'expo-file-system';
import { db } from '../../firebase/config'; // Adjust path as needed
import { collection, addDoc } from 'firebase/firestore';

const CreatorScreen = () => {
  const [selectedFiles, setSelectedFiles] = useState<(string | null)[]>([null, null, null]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [clientNumber, setClientNumber] = useState('');

  const pickImage = async (index: number) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      const newFiles = [...selectedFiles];
      newFiles[index] = result.assets[0].uri;
      setSelectedFiles(newFiles);
    }
  };

  const pickFile = async (index: number) => {
    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*',
      copyToCacheDirectory: true,
    });

    if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
      const newFiles = [...selectedFiles];
      newFiles[index] = result.assets[0].uri;
      setSelectedFiles(newFiles);
    }
  };

  const handlePickOption = (index: number) => {
    Alert.alert('Select File Type', 'Choose the type of file to upload', [
      { text: 'Image', onPress: () => pickImage(index) },
      { text: 'Document', onPress: () => pickFile(index) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const uploadFilesToSupabase = async () => {
    try {
      let uploadedFiles: string[] = [];

      for (const fileUri of selectedFiles) {
        if (!fileUri) continue;

        // Read file as blob
        const fileName = fileUri.split('/').pop() || `file_${Date.now()}`;
        const fileExt = fileName.split('.').pop();
        const fileType = fileExt === 'pdf' ? 'application/pdf' : 'image/jpeg';

        const fileData = await FileSystem.readAsStringAsync(fileUri, {
          encoding: FileSystem.EncodingType.Base64,
        });
        const fileBuffer = Buffer.from(fileData, 'base64');

        // Upload to Supabase Storage
        const { data, error } = await supabase.storage
          .from('upload') // replace with your bucket name
          .upload(`upload/${Date.now()}_${fileName}`, fileBuffer, {
            contentType: fileType,
            upsert: true,
          });

        if (error) {
          throw error;
        }

        uploadedFiles.push(data.path);
      }

      // Save metadata to Supabase table
      const { error: insertError } = await supabase
        .from('upload') // replace with your table name
        .insert([
          {
            phone_number: phoneNumber,
            amount,
            client_number: clientNumber,
            files: uploadedFiles,
          },
        ]);

      if (insertError) throw insertError;

      // Save to Firebase Firestore
      await addDoc(collection(db, 'creator_uploads'), {
        creator_phone: phoneNumber,
        amount,
        client_phone: clientNumber,
        file_uris: uploadedFiles,
        created_at: new Date(),
      });

      Alert.alert('Success', 'Files and data uploaded to Supabase and Firebase!');
    } catch (error: any) {
      console.error('Upload failed:', error);
      Alert.alert('Error', error.message || 'Upload failed.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Upload Work</Text>

      {selectedFiles.map((file, index) => (
        <TouchableOpacity
          key={index}
          style={styles.uploadBox}
          onPress={() => handlePickOption(index)}
        >
          {file ? (
            file.endsWith('.pdf') ? (
              <Text style={styles.pdfText}>PDF Uploaded</Text>
            ) : (
              <Image source={{ uri: file }} style={styles.previewImage} />
            )
          ) : (
            <Text style={styles.uploadText}>Upload File {index + 1}</Text>
          )}
        </TouchableOpacity>
      ))}

      <TextInput
        style={styles.input}
        placeholder="Client Phone Number"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
      />

      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <TextInput
        style={styles.input}
        placeholder="Client Number"
        value={clientNumber}
        onChangeText={setClientNumber}
      />

      <TouchableOpacity style={styles.submitButton} onPress={uploadFilesToSupabase}>
        <Text style={styles.submitText}>Send to Client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default CreatorScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  uploadBox: {
    width: '100%',
    height: 150,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  uploadText: {
    color: '#666',
  },
  pdfText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'cover',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#008080',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
