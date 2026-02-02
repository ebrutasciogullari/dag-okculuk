    import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
    import { useState } from 'react';
    import { useRouter } from 'expo-router';

    export default function LoginScreen() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);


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
    
      <View style={styles.optionsRow}>

  {/* ✅ SOL GRUP: Checkbox + Beni hatırla */}
  <View style={styles.leftOptions}>
    <Pressable 
      style={[styles.checkbox, rememberMe && styles.checkboxActive]}
      onPress={() => setRememberMe(!rememberMe)}
    >
      {rememberMe && <Text style={styles.check}>✓</Text>}
    </Pressable>

    <Text style={styles.rememberText}>Beni hatırla</Text>
  </View>

  {/* ✅ SAĞ: Şifremi Unuttum */}
  <Pressable onPress={() => router.push('/forgot')}>
    <Text style={styles.link}>Şifremi unuttum</Text>
  </Pressable>

</View>

     <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Giriş yap</Text>
      </Pressable>


    </View>

    {/* EN ALTTaki SABİT YAZI */}
    <Pressable onPress={() => router.push('../register')}>
      <Text style={styles.bottomText}>
        Hesabın yok mu? Şimdi kayıt ol 
      </Text>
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
  flex: 1,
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
    marginBottom: 10, // en alttan azıcık yukarı
    color: '#000',
  },
 optionsRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',   // 🔥 DİK HİZALAMA BURADA DÜZELİR
  marginTop: 16,
},

leftOptions: {
  flexDirection: 'row',
  alignItems: 'center',   // 🔥 Checkbox ile yazı hizalanır
},

checkbox: {
  width: 20,
  height: 20,
  borderRadius: 4,
  borderWidth: 1,
  borderColor: '#FA6C00',
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: 8,
},

checkboxActive: {
  backgroundColor: '#FA6C00',
},

check: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 14,
},

rememberText: {
  color: '#000',
},




});
