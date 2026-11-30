import { useRef, useState, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet, DrawerLayoutAndroid, BackHandler, StatusBar,
} from 'react-native';
import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';
import { colors } from './src/theme';



export default function App() {
  const drawer = useRef(null);
  const [screen, setScreen] = useState('Main');



  const navigation = {
    navigate: (name) => {
      setScreen(name);
      drawer.current?.closeDrawer();
    },
  };

 

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'About') {
        setScreen('Main');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [screen]);



  const drawerContent = () => (
    <View style={styles.drawer}>
      <Text style={styles.drawerTitle}>Menu</Text>
      <DrawerItem label="Pay Calculator" active={screen === 'Main'}
        onPress={() => navigation.navigate('Main')} />
      <DrawerItem label="About" active={screen === 'About'}
        onPress={() => navigation.navigate('About')} />
    </View>
  );

  return (
    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={280}
      drawerPosition="left"
      renderNavigationView={drawerContent}
    >
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <Pressable onPress={() => drawer.current?.openDrawer()} hitSlop={12}>
            <Text style={styles.menuIcon}>☰</Text>
          </Pressable>
          <Text style={styles.headerTitle}>
            {screen === 'Main' ? 'Pay Calculator' : 'About'}
          </Text>
        </View>

        {screen === 'Main' ? <MainScreen /> : <AboutScreen navigation={navigation} />}
      </View>
    </DrawerLayoutAndroid>
  );
}



function DrawerItem({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.drawerItem, active && styles.drawerItemActive]}>
      <Text style={[styles.drawerItemText, !active && { color: colors.muted }]}>{label}</Text>
    </Pressable>
  );
}



const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingTop: (StatusBar.currentHeight || 0) + 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  menuIcon: { color: colors.text, fontSize: 24, marginRight: 20 },
  headerTitle: { color: colors.text, fontSize: 20, fontWeight: '600' },
  drawer: {
    flex: 1,
    backgroundColor: colors.drawer,
    paddingTop: (StatusBar.currentHeight || 0) + 16,
    paddingHorizontal: 12,
  },
  drawerTitle: { color: colors.text, fontSize: 18, fontWeight: '600', marginBottom: 16, marginLeft: 8 },
  drawerItem: { paddingVertical: 14, paddingHorizontal: 12, borderRadius: 8, marginBottom: 4 },
  drawerItemActive: { backgroundColor: colors.surface },
  drawerItemText: { color: colors.text, fontSize: 16 },
});