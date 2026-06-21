import React, { useState } from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Organization } from '@/data/organizations';
import { FaithTheme } from '@/theme';

const AMOUNTS = [100, 250, 500, 1000, 2500];

interface Props {
  visible: boolean;
  org: Organization | null;
  theme: FaithTheme;
  onClose: () => void;
}

export function DonateModal({ visible, org, theme, onClose }: Props) {
  const [amount, setAmount] = useState(250);

  if (!org) return null;

  const handleDonate = async () => {
    try {
      await Linking.openURL(org.donationUrl);
    } catch {
      // If Linking fails (e.g. in web simulator), silently ignore
    }
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={[styles.sheet, { backgroundColor: theme.card }]} onPress={() => {}}>
          <Text style={styles.orgLogo}>{org.logoEmoji}</Text>
          <Text style={[styles.orgName, { color: theme.text }]}>{org.name}</Text>
          <Text style={[styles.orgCause, { color: theme.accent }]}>{org.cause}</Text>

          <Text style={[styles.sectionLabel, { color: theme.subtext }]}>Select amount (₹)</Text>
          <View style={styles.amountRow}>
            {AMOUNTS.map((a) => (
              <Pressable
                key={a}
                onPress={() => setAmount(a)}
                style={[
                  styles.amountBtn,
                  {
                    backgroundColor: amount === a ? theme.primary : 'transparent',
                    borderColor: amount === a ? theme.accent : theme.primary,
                  },
                ]}
              >
                <Text style={[styles.amountText, { color: amount === a ? '#FFF' : theme.subtext }]}>
                  ₹{a}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={[styles.note, { color: theme.subtext }]}>
            Tapping Donate opens {org.name}'s official donation page in your browser.
            SacredSpace does not process or store payment details.
          </Text>

          <Pressable
            onPress={handleDonate}
            style={[styles.donateBtn, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.donateBtnText}>Donate ₹{amount} →</Text>
          </Pressable>

          <Pressable onPress={onClose} style={styles.cancelBtn}>
            <Text style={[styles.cancelText, { color: theme.subtext }]}>Cancel</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'flex-end' },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 40,
    alignItems: 'center',
    gap: 10,
  },
  orgLogo: { fontSize: 44, marginBottom: 4 },
  orgName: { fontSize: 18, fontWeight: '800', textAlign: 'center' },
  orgCause: { fontSize: 12, fontWeight: '600', textAlign: 'center' },
  sectionLabel: { marginTop: 12, fontSize: 12, alignSelf: 'flex-start' },
  amountRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  amountBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  amountText: { fontSize: 14, fontWeight: '600' },
  note: { fontSize: 11, textAlign: 'center', lineHeight: 16, marginTop: 8 },
  donateBtn: {
    width: '100%',
    padding: 16,
    borderRadius: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  donateBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  cancelBtn: { padding: 10 },
  cancelText: { fontSize: 14 },
});
