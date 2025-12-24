import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, StatusBar, Text } from 'react-native';
import Colors from '@constants/Colors';

export default function DummyScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle='light-content' backgroundColor={Colors.dark_void} />

      <Text style={{ color: Colors.snow }}>Dummy Screen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark_void,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
