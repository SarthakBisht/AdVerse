import { StyleSheet, View } from 'react-native';
import { useStore } from '@/state/store';
import { getFaithById } from '@/data/faiths';
import { Shrine } from '@/components/shrine/Shrine';

export default function ShrineTab() {
  const { faith, shrineConfig } = useStore((s) => ({
    faith: s.faith,
    shrineConfig: s.shrineConfig,
  }));

  if (!faith) return null;

  const faithData = getFaithById(faith);
  const config = shrineConfig[faith];
  const elementIds = config?.elementIds ?? faithData.defaultElementIds;

  return (
    <View style={styles.root}>
      <Shrine faith={faithData} elementIds={elementIds} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
