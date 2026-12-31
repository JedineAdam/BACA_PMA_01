import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { obce } from '../data/obce';
import { filtrujObce } from '../utils/hladanie';

const ONESKORENIE_MS = 400;

export default function HladanieObci() {
  const [text, setText] = useState('');
  const [hladanyText, setHladanyText] = useState('');

  useEffect(() => {
    const casovac = setTimeout(() => setHladanyText(text.trim()), ONESKORENIE_MS);
    return () => clearTimeout(casovac);
  }, [text]);

  const najdene = useMemo(() => filtrujObce(obce, hladanyText), [hladanyText]);

  function vymaz() {
    setText('');
    setHladanyText('');
  }

  return (
    <SafeAreaView style={styles.obrazovka}>
      <Text style={styles.nadpis}>Obce Prešovského kraja</Text>

      <View style={styles.pole}>
        <TextInput
          style={styles.vstup}
          value={text}
          onChangeText={setText}
          placeholder="Hľadaj obec…"
          placeholderTextColor={farby.tlmeny}
          autoCorrect={false}
          autoCapitalize="none"
          spellCheck={false}
          returnKeyType="search"
        />
        {text.length > 0 && (
          <Pressable
            style={styles.tlacidlo}
            onPress={vymaz}
            accessibilityRole="button"
            accessibilityLabel="Vymazať hľadaný text"
          >
            <Text style={styles.krizik}>✕</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.pocet}>
        Nájdené: {najdene.length} z {obce.length}
      </Text>

      <FlatList
        data={najdene}
        keyExtractor={(obec) => String(obec.id)}
        renderItem={({ item }) => (
          <View style={styles.riadok}>
            <Text style={styles.nazov}>{item.nazov}</Text>
            <Text style={styles.okres}>{item.okres}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.prazdne}>Nič sme nenašli pre „{hladanyText}“.</Text>
        }
        contentContainerStyle={styles.zoznam}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </SafeAreaView>
  );
}

const farby = {
  pozadie: '#eef3f1',
  karta: '#ffffff',
  text: '#17302a',
  tlmeny: '#5a6b66',
  akcent: '#0f6b57',
  okraj: '#c5d3ce',
};

const styles = StyleSheet.create({
  obrazovka: {
    flex: 1,
    backgroundColor: farby.pozadie,
  },
  nadpis: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    fontSize: 26,
    fontWeight: '700',
    color: farby.akcent,
  },
  pole: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    backgroundColor: farby.karta,
    borderWidth: 1,
    borderColor: farby.okraj,
    borderRadius: 12,
  },
  vstup: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 14,
    fontSize: 17,
    color: farby.text,
  },
  tlacidlo: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  krizik: {
    fontSize: 18,
    color: farby.tlmeny,
  },
  pocet: {
    marginHorizontal: 16,
    marginVertical: 12,
    fontSize: 15,
    fontWeight: '600',
    color: farby.text,
  },
  zoznam: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  riadok: {
    marginBottom: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: farby.karta,
    borderRadius: 10,
  },
  nazov: {
    fontSize: 18,
    fontWeight: '600',
    color: farby.text,
  },
  okres: {
    marginTop: 2,
    fontSize: 14,
    color: farby.tlmeny,
  },
  prazdne: {
    marginTop: 32,
    fontSize: 16,
    textAlign: 'center',
    color: farby.tlmeny,
  },
});
