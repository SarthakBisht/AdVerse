import React, { useCallback, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

import { Faith, getCatalogElement, InteractionId } from '@/data/faiths';
import { faithThemes } from '@/theme';
import { DeitySlot } from './DeitySlot';
import { InteractionBar } from './InteractionBar';
import { DiyaFlame } from '@/components/effects/DiyaFlame';
import { FlowerFall } from '@/components/effects/FlowerFall';
import { IncenseSmoke } from '@/components/effects/IncenseSmoke';
import { CandleLight } from '@/components/faith/CandleLight';
import { TasbihCounter } from '@/components/faith/TasbihCounter';
import { QiblaCompass } from '@/components/faith/QiblaCompass';
import { MeditationTimer } from '@/components/faith/MeditationTimer';

interface Props {
  faith: Faith;
  elementIds: string[];
}

export function Shrine({ faith, elementIds }: Props) {
  const theme = faithThemes[faith.id];
  const [activeInteractions, setActiveInteractions] = useState<Set<InteractionId>>(new Set());
  const [flowerTrigger, setFlowerTrigger] = useState(0);
  const [modalWidget, setModalWidget] = useState<InteractionId | null>(null);

  const handleAction = useCallback(
    async (id: InteractionId) => {
      if (id === 'tasbih' || id === 'qibla' || id === 'meditation') {
        setModalWidget(id);
        return;
      }
      if (id === 'flower') {
        setFlowerTrigger((t) => t + 1);
        return;
      }
      setActiveInteractions((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
    },
    []
  );

  const elements = elementIds
    .map((id) => getCatalogElement(faith, id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getCatalogElement>>[];

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={theme.backdropGradient as [string, string]}
        style={StyleSheet.absoluteFill}
      />

      <FlowerFall trigger={flowerTrigger} />

      {/* Shrine header / backdrop */}
      <View style={[styles.arch, { borderColor: theme.accent }]}>
        <Text style={styles.archEmoji}>{faith.emoji}</Text>
        <Text style={[styles.archTitle, { color: theme.accent }]}>{faith.name}</Text>
        <Text style={[styles.archTagline, { color: theme.subtext }]}>{faith.tagline}</Text>

        {/* Effects row */}
        <View style={styles.effectsRow}>
          {activeInteractions.has('diya') && <DiyaFlame active size={36} />}
          {activeInteractions.has('incense') && <IncenseSmoke active />}
          {(activeInteractions.has('candle')) && (
            <CandleLight lit size={36} />
          )}
        </View>
      </View>

      {/* Deity / element grid */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.elementRow}
        style={styles.elementScroll}
      >
        {elements.length > 0 ? (
          elements.map((el) => (
            <DeitySlot key={el.id} element={el} theme={theme} />
          ))
        ) : (
          <Text style={[styles.empty, { color: theme.subtext }]}>
            Add deities from the Customize tab
          </Text>
        )}
      </ScrollView>

      {/* Interaction bar */}
      <View style={[styles.barWrap, { backgroundColor: theme.background + 'CC' }]}>
        <InteractionBar
          interactions={faith.interactions}
          theme={theme}
          onAction={handleAction}
          activeIds={activeInteractions}
        />
      </View>

      {/* Faith-specific widgets in a modal */}
      <Modal
        visible={modalWidget !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setModalWidget(null)}
      >
        <Pressable style={styles.overlay} onPress={() => setModalWidget(null)}>
          <Pressable style={[styles.sheet, { backgroundColor: theme.card }]} onPress={() => {}}>
            {modalWidget === 'tasbih' && <TasbihCounter />}
            {modalWidget === 'qibla' && <QiblaCompass />}
            {modalWidget === 'meditation' && <MeditationTimer />}
            <Pressable style={styles.closeBtn} onPress={() => setModalWidget(null)}>
              <Text style={[styles.closeText, { color: theme.subtext }]}>Close</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  arch: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 28,
    borderBottomWidth: 1,
  },
  archEmoji: { fontSize: 48 },
  archTitle: { fontSize: 24, fontWeight: '800', marginTop: 4 },
  archTagline: { fontSize: 12, textAlign: 'center', marginTop: 4, paddingHorizontal: 24, lineHeight: 18 },
  effectsRow: { flexDirection: 'row', gap: 16, marginTop: 12, minHeight: 40 },
  elementScroll: { flexGrow: 0, paddingVertical: 16 },
  elementRow: { paddingHorizontal: 16, gap: 10, alignItems: 'flex-start' },
  empty: { padding: 24, fontSize: 14 },
  barWrap: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(255,255,255,0.1)' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 32,
  },
  closeBtn: { marginTop: 16, alignSelf: 'center', padding: 10 },
  closeText: { fontSize: 14 },
});
