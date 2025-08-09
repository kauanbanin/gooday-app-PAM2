import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
const colors = {
    primary400: '#52C41A',
    primary200: '#93e6be',
    primary300: '#62daa0',
    neutral800: '#262626',  
    white: '#FFFFFF',
    neutral200: '#F0F0F0'
  };
const WelcomeScreen = () => {
 
  return (
    <View style={styles.container}>
    {/* primeira parte - imagem*/}
<View style={styles.imageSection}> 
  <Image 
    source={require('../assets/casual_dog.png')} 
    style={{width: 350, height: 300}}
    resizeMode='contain'
  />
</View>

   {/* segunda parte - textos */}
<View style={styles.textSection}>
  <Text>Ótimo dia!</Text>
  <Text>Como deseja acessar?</Text>
</View>
     {/* parte 3 - botoes*/}
     <View style={styles.buttonSection}>
        {/* Botão do Google */}
        <TouchableOpacity style={styles.googleButton}>
            <Image source={require('../assets/Google.png')} />
            <Text style={styles.googleButtonText}>Como deseja acessar?</Text>
        </TouchableOpacity>
        {/* Outras opções */}
        {/* Outras opções */}
<TouchableOpacity style={styles.otherButton}>
<Text style={styles.otherButtonText}>Outras opções</Text>  
</TouchableOpacity>
     </View>
  </View>
  );
};
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.white,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    
    imageSection: {
      marginBottom: 40,
    },
    
    textSection: {
      marginBottom: 40,
      alignItems: 'center',
      
    },
    
    buttonSection: {
      width: '100%',
    },
    // Adicione no seu StyleSheet:
googleButton: {
    backgroundColor: colors.primary300,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft:20,
    paddingRight: 30,
    marginBottom: 15,
  },
  
  googleButtonText: {
    color: colors.white,
    marginLeft: 10,
    fontSize: 14,
  },
  
  otherButton: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary300,
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
  },
  otherButtonText: {
    color: colors.neutral800,
    fontSize: 16,
  },
  });
export default WelcomeScreen;