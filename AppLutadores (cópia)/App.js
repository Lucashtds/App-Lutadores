import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView
} from 'react-native';

// --DADOS (ARRAY DE OBJETOS) ---
const LUTADORES = [
  {
    id: '1',
    nome: 'Charles Oliveira',
    apelido: 'Do Bronx',
    idade: 34,
    categoria: 'Peso Leve',
    cartel: '34-9-0',
    equipe: 'Chute Boxe Diego Lima',
    imagem: '//s2-ge.glbimg.com/V0-P1fZYBjkX2Cdh7jdOEbxbcs0=/1153x96:2504x2507/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2021/X/C/0ioqslSDyD7U5zZseOLg/gettyimages-1290965331.jpg',
    bio: 'Ex-campeão peso-leve do UFC e maior finalizador da história da organização.'
  },
  {
    id: '2',
    nome: 'Alex Pereira',
    apelido: 'Poatan',
    idade: 36,
    categoria: 'Peso Meio-Pesado',
    cartel: '10-2-0',
    equipe: 'Teixeira MMA & Fitness',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNVHnT6-C-hIxuN9Gz3EDITnpQkiNnzBDsqg&s',
    bio: 'Campeão em duas divisões e conhecido por seu poder de nocaute devastador.'
  },
  {
    id: '3',
    nome: 'Amanda Nunes',
    apelido: 'A Leoa',
    idade: 35,
    categoria: 'Peso Galo',
    cartel: '23-5-0',
    equipe: 'American Top Team',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNtTpB3QiQq_7knFil5dwoSHf1Hf8EVH1_hg&s',
    bio: 'Considerada a maior lutadora de MMA de todos os tempos.'
  },
  {
    id: '4',
    nome: 'Jon Jones',
    apelido: 'Bones',
    idade: 36,
    categoria: 'Peso Pesado',
    cartel: '27-1-0',
    equipe: 'Jackson Wink MMA',
    imagem: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/3db9ec21488485.563021ca53113.jpg',
    bio: 'Atual campeão peso-pesado e um dos lutadores mais dominantes da história.'
  }
];
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// --TELAS-- -
  // 1. Tela de Lista (Home)
function HomeScreen({ navigation }) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Ranking de Lutadores</Text>
        <FlatList
          data={LUTADORES}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.cardItem}
              onPress={() => navigation.navigate('Detalhes', { lutador: item })}
            >
              <Text style={styles.cardText}>{item.nome}</Text>
              <Text style={styles.cardSubtext}>{item.categoria}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

// 2. Tela de Detalhes
function DetailsScreen({ route }) {
  const { lutador } = route.params;
  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: lutador.imagem }} style={styles.detailImage} resizeMode="contain" />
      <View style={styles.infoContainer}>
        <Text style={styles.detailTitle}>{lutador.nome}</Text>
        <Text style={styles.nickname}>"{lutador.apelido}"</Text>

        <View style={styles.statsGrid}>
          <Text style={styles.infoLabel}>Idade: <Text style={styles.infoValue}>{lutador.idade}</Text></Text>
          <Text style={styles.infoLabel}>Peso: <Text style={styles.infoValue}>{lutador.categoria}</Text></Text>
          <Text style={styles.infoLabel}>Cartel: <Text style={styles.infoValue}>{lutador.cartel}</Text></Text>
          <Text style={styles.infoLabel}>Equipe: <Text style={styles.infoValue}>{lutador.equipe}</Text></Text>
        </View>

        <Text style={styles.bioTitle}>Biografia</Text>
        <Text style={styles.bioText}>{lutador.bio}</Text>
      </View>
    </ScrollView>
  );
}

// 3. Tela Sobre o Jogo
function AboutGameScreen() {
  return (
    <View style={styles.containerCenter}>
      <Text style={styles.title}>Sobre o UFC/MMA</Text>
      <Text style={styles.description}>
        O MMA (Artes Marciais Mistas) é um esporte de combate que inclui golpes e finalizações de diversas modalidades.
        O UFC é a maior organização do mundo, onde os melhores atletas se enfrentam no famoso Octógono.
      </Text>
    </View>
  );
}

// 4. Tela Desenvolvedor
function DevScreen() {
  return (
    <View style={styles.containerCenter}>
      <View>
        <Image style={styles.devAvatar} source={require("./assets/Lucas.jpg")} />
      </View>
      <Text style={styles.title}>Lucas Henrique</Text>
      <Text style={styles.description}>Desenvolvedor Mobile | Turma 2026</Text>
      <Text style={styles.cardSubtext}>GitHub: Lucashtds</Text>
    </View>
  );
}

// --NAVEGAÇÃO PRINCIPAL ---
function MainStack() {
  return (
    <Stack.Navigator screenOptions={{
      headerStyle: { backgroundColor: '#1a1a1a' },
      headerTintColor: '#e51c23',
      headerTitleStyle: { fontWeight: 'bold' },
    }}>
      <Stack.Screen name="Lista de Atletas" component={HomeScreen} />
      <Stack.Screen name="Detalhes" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{
        tabBarStyle: { backgroundColor: '#1a1a1a' },
        tabBarActiveTintColor: '#e51c23',
        tabBarInactiveTintColor: '#888',
        headerShown: false
      }}>
        <Tab.Screen name="Lutadores" component={MainStack} />
        <Tab.Screen name="Sobre o Esporte" component={AboutGameScreen} />
        <Tab.Screen name="Dev" component={DevScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// --ESTILIZAÇÃO ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20 },
  containerCenter: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  cardItem: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#e51c23'
  },
  cardText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cardSubtext: { color: '#888', fontSize: 14 },
  detailImage: { width: '100%', height: 300, marginBottom: 10 },
  infoContainer: { paddingBottom: 30 },
  detailTitle: { color: '#fff', fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  nickname: { color: '#e51c23', fontSize: 18, fontStyle: 'italic', textAlign: 'center', marginBottom: 20 },
  statsGrid: { backgroundColor: '#1a1a1a', padding: 15, borderRadius: 10 },
  infoLabel: { color: '#e51c23', fontWeight: 'bold', marginBottom: 5 },
  infoValue: { color: '#fff', fontWeight: 'normal' },
  bioTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  bioText: { color: '#ccc', lineHeight: 22 },
  description: { color: '#ccc', textAlign: 'center', fontSize: 16, lineHeight: 24 },
  devAvatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#333', marginBottom: 20 }
});