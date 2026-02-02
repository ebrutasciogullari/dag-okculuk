    import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
    import { useState } from 'react';
    import { useRouter } from 'expo-router';
   


    export default function RegisterScreen() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [password2, setPassword2] = useState('');

    


    return (
  <View style={styles.container}>
    {/* ÜSTTE SABİT BAŞLIK */}
    <Text style={styles.title}>Hoş geldiniz!</Text>

    {/* ORTADAKİ FORM BLOĞU */}
    <View style={styles.formContainer}>
      <Text style={styles.label}>E-posta</Text>
      <TextInput
        style={styles.input}
        placeholder="ornek@mail.com"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Şifre</Text>
      <TextInput
        style={styles.input}
        placeholder="********"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Text style={styles.label}>Şifre Tekrar</Text>
      <TextInput
        style={styles.input}
        placeholder="********"
        secureTextEntry
        value={password}
        onChangeText={setPassword2}
      />

</View>

     <Pressable onPress={() => router.back()} style={styles.button} >
        <Text style={styles.buttonText}>Kayıt ol</Text>
      </Pressable>
      
    </View>

    

);



    }

    const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FA6C00',
    alignSelf: 'flex-start', // sol üst
    marginTop: 40,
  },

  // ORTA FORM BLOĞU
  formContainer: {
  justifyContent: 'flex-start', // artık tam ortaya ZORLAMIYOR
  marginTop: 100,               // 🔥 formu yukarı çekiyor
},

  label: {
    color: '#FA6C00',
    marginBottom: 6,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
 
  button: {
  backgroundColor: '#FA6C00',
  marginTop: 32,
  paddingVertical: 14,
  paddingHorizontal: 40,
  borderRadius: 30,
  alignItems: 'center',
  alignSelf: 'center',  // 🔥 Kısa ama ortalı
},
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  
  link: {
    color: '#000000ff',
  },
  bottomText: {
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 5, // en alttan azıcık yukarı
    color: '#000',
  },

});
