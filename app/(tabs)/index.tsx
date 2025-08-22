import React from 'react';
 import { View, Text, Image, StyleSheet } from 'react-native';
  export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/Profile1.jpg')}
                style={styles.profileImage}
      />
    
      <Text style={styles.name}>Maham Maryam </Text>
      <Text style={styles.bio}>
       A passionate and creative individual skilled in art and illustration, with a strong 
background in graphic design. Experienced in blending creativity with technology, 
possessing hands-on knowledge of C++ programming and web development. Always eager 
to learn new tools, design modern user experiences, and build innovative digital solutions. 
</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#000000ff',
  },
  profileImage: {
    width: 250,
    height: 350,
    borderRadius: 60, 
    marginBottom: 30,
  },
  name: {
    fontSize: 54,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#efefefff',
  },
  bio: {
    fontSize: 19,
    textAlign: 'center',
    color: '#ffffffff',
  },
});
