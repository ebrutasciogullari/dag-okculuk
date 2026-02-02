    import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
    import { useState } from 'react';
    import { useRouter } from 'expo-router';
    import { Ionicons } from '@expo/vector-icons';
    import { Alert } from 'react-native';



    export default function LoginScreen() {
    const router = useRouter();

    const [email, setEmail] = useState('');
  


    return (
  <View style={styles.container}>
    <Pressable onPress={() => router.back()} style={styles.backButton}>
  <Ionicons name="arrow-back" size={28} color="#FA6C00" />
</Pressable>

    {/* ÜSTTE SABİT BAŞLIK */}
    <Text style={styles.title}>Şifremi Unuttum</Text>
    <Text style={styles.text}>Lütfen kayıtlı e-posta hesabını gir. Sana yeni şifreni göndereceğiz. Daha sonra gönderdiğimiz şifreyi “Ayarlar” > “Şifre değiştir” üzerinden değiştirebilirsin. </Text>
    
    {/* ORTADAKİ FORM BLOĞU */}
    <View style={styles.formContainer}>
      <Text style={styles.label}>E-posta</Text>
      <TextInput
        style={styles.input}
        placeholder="ornek@mail.com"
        value={email}
        onChangeText={setEmail}
      />

    
      <View style={styles.optionsRow}>

</View>

     <Pressable onPress={() => {Alert.alert(
  "E-posta gönderildi!",
  "Lütfen gelen kutunu kontrol et ve geçici şifrenle giriş yap.",
  [
    {
      text: "Giriş ekranına dön",
      onPress: () => router.back(),
      style: "default"
    }
  ]
);
}} style={styles.button}>
        <Text style={styles.buttonText}>Gönder</Text>
      </Pressable>


    </View>

    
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
    alignSelf: 'center', // sol üst
    marginTop: 60,
  },

  // ORTA FORM BLOĞU
  formContainer: {
  flex: 1,
  justifyContent: 'flex-start', // artık tam ortaya ZORLAMIYOR
  marginTop: 10,               // 🔥 formu yukarı çekiyor
},
text: {
  color: '#4a4a4aff',
  textAlign: 'center',
  marginTop: 40,
  padding: 14,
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
  shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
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
backButton: {
  position: 'absolute',
  top: 55,      // 🔥 45 yerine 30 (çok aşağıdaysa görünmez)
  left: 16,
  zIndex: 999,
},

backText: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#FA6C00',
},













});
