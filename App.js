import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Button, 
  Pressable, 
  Switch, 
  Alert, 
  FlatList 
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  // Step 1 & 2: TextInput States
  const [name, setName] = useState('Juan');
  const [age, setAge] = useState('19');
  
  // Step 3: Counter State
  const [count, setCount] = useState(3);
  
  // Step 5: Switch State
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Step 7: FlatList Data
  const foods = [
    { id: '1', name: 'Adobo' },
    { id: '2', name: 'Sinigang' },
    { id: '3', name: 'Lechon' },
    { id: '4', name: 'Halo-halo' },
    { id: '5', name: 'Pancit' },
  ];

  // This holds everything ABOVE the list. 
  // This fixes the issue mentioned in the lab manual hint!
  const HeaderComponent = (
    <View style={styles.headerContainer}>
      <Text style={[styles.title, isDarkMode && styles.darkText]}>Input Lab</Text>
      
      {/* Step 1 & 2: Name Input */}
      <Text style={[styles.label, isDarkMode && styles.darkText]}>Your name</Text>
      <TextInput
        style={[styles.input, isDarkMode && styles.darkInput]}
        value={name}
        onChangeText={setName} // Updates the greeting instantly
      />
      <Text style={[styles.greeting, isDarkMode && styles.darkText]}>Hello, {name}!</Text>

      {/* Step 2: Age Input (numeric keyboard) */}
      <Text style={[styles.label, isDarkMode && styles.darkText]}>Age (numeric keyboard)</Text>
      <TextInput
        style={[styles.input, isDarkMode && styles.darkInput]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        keyboardType="numeric"
      />

      {/* Step 3: Counter */}
      <Text style={[styles.label, isDarkMode && styles.darkText]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Text style={[styles.counterText, isDarkMode && styles.darkText]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>

      {/* Step 4: Pressable (Changes color when pressed) */}
      <Pressable
        style={({ pressed }) => [
          styles.pressableBtn,
          { backgroundColor: pressed ? '#999' : '#ccc' }
        ]}
        onPress={() => setCount(0)} // Resets counter
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch */}
      <View style={styles.switchRow}>
        <Text style={[styles.label, isDarkMode && styles.darkText]}>Dark Mode</Text>
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
        />
      </View>

      {/* Step 6: Alert */}
      <Button 
        title="SHOW ALERT" 
        onPress={() => Alert.alert("Hello!", "You pressed the alert button.", [{ text: "OK" }])} 
      />

      <Text style={[styles.subtitle, isDarkMode && styles.darkText]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      {/* Step 5: Dark Mode background changes here */}
      <SafeAreaView style={[styles.container, isDarkMode && styles.darkContainer]}>
        
        {/* Step 7: FlatList */}
        <FlatList
          data={foods}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={HeaderComponent} // Puts all inputs at the top of the list
          renderItem={({ item }) => (
            <View style={[styles.listItem, isDarkMode && styles.darkListItem]}>
              <Text style={[styles.listText, isDarkMode && styles.darkText]}>{item.id}. {item.name}</Text>
            </View>
          )}
        />

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  darkContainer: {
    backgroundColor: '#121212',
  },
  headerContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    color: '#000'
  },
  darkInput: {
    backgroundColor: '#333',
    borderColor: '#555',
    color: '#fff'
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  counterText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  pressableBtn: {
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  pressableText: {
    fontWeight: 'bold',
    color: '#333',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  listItem: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 8,
    borderRadius: 5,
  },
  darkListItem: {
    backgroundColor: '#1e1e1e',
  },
  listText: {
    fontSize: 16,
  },
  darkText: {
    color: '#fff',
  }
});