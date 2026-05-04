import { useMemo } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function AccountScreen() {
  const orderTabs = useMemo(
    () => [
      { label: 'To Pay', icon: { lib: 'mci', name: 'wallet-outline' } },
      { label: 'To Ship', icon: { lib: 'mci', name: 'cube-outline' } },
      { label: 'To Receive', icon: { lib: 'mci', name: 'truck-outline' } },
      { label: 'To Review', icon: { lib: 'mci', name: 'message-text-outline' } },
      { label: 'Returns&\nCancellations', icon: { lib: 'mci', name: 'backup-restore' } },
    ],
    []
  );

  const renderTabIcon = (tab) => {
    if (tab.icon.lib === 'mci') {
      return <MaterialCommunityIcons name={tab.icon.name} size={26} color={COLORS.orange} />;
    }
    return <Ionicons name="ellipse-outline" size={26} color={COLORS.orange} />;
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileTop}>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarFace}>××</Text>
              <Text style={styles.avatarSmile}>﹀</Text>
              <View style={styles.avatarCam}>
                <Ionicons name="camera-outline" size={14} color={COLORS.muted} />
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.username}>mminhas1405</Text>
              <Text style={styles.statsLine}>0 Wishlist · 0 Followed Stores · 0 Vouchers</Text>
            </View>

            <Pressable style={styles.cameraTop}>
              <Ionicons name="camera-outline" size={20} color={COLORS.dark} />
            </Pressable>
          </View>

          <View style={styles.plantRow}>
            <Text style={styles.plantTitle}>Plant. Grow. Win !</Text>
            <Pressable style={styles.growHere}>
              <Text style={styles.growHereText}>Grow Here</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.orange} />
            </Pressable>
          </View>

          <View style={styles.featureRow}>
            <View style={styles.featureCard}>
              <View style={styles.featureHeader}>
                <View style={styles.coinIcon}>
                  <Ionicons name="logo-bitcoin" size={18} color="#F59E0B" />
                </View>
                <Text style={styles.featureTitle}>Daraz Coins</Text>
              </View>
              <Text style={styles.featureSub}>
                Save Upto <Text style={styles.featureSubRed}>Rs.150 with{'\n'}Coins</Text>
              </Text>
              <Pressable style={styles.featureBtn}>
                <Text style={styles.featureBtnText}>Shop Now</Text>
              </Pressable>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureHeader}>
                <View style={styles.freeIcon}>
                  <Text style={styles.freeIconText}>FREE</Text>
                </View>
                <Text style={styles.featureTitle}>Daraz Freebie</Text>
              </View>
              <Text style={styles.featureSub} numberOfLines={2}>
                Invite and Win{'\n'}
                <Text style={styles.featureSubRed}>iPhone 17 Pro{'\n'}Max &amp; Haier ...</Text>
              </Text>
              <Pressable style={styles.featureBtn}>
                <Text style={styles.featureBtnText}>Play Now</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.shortcutRow}>
            <View style={styles.shortcutItem}>
              <View style={[styles.shortcutIcon, { backgroundColor: '#DCFCE7' }]}>
                <Ionicons name="leaf-outline" size={22} color="#16A34A" />
              </View>
              <Text style={styles.shortcutLabel}>Daraz Land</Text>
            </View>
            <View style={styles.shortcutItem}>
              <View style={[styles.shortcutIcon, { backgroundColor: '#DBEAFE' }]}>
                <MaterialCommunityIcons name="candy-outline" size={24} color="#2563EB" />
              </View>
              <Text style={styles.shortcutLabel}>Daraz Candy</Text>
            </View>
            <View style={styles.shortcutItem}>
              <View style={[styles.shortcutIcon, { backgroundColor: '#FFEDD5' }]}>
                <Ionicons name="home-outline" size={22} color="#F97316" />
              </View>
              <Text style={styles.shortcutLabel}>Pay Utilities</Text>
            </View>
            <View style={styles.shortcutItem}>
              <View style={[styles.shortcutIcon, { backgroundColor: '#EDE9FE' }]}>
                <Ionicons name="pricetag-outline" size={22} color="#7C3AED" />
              </View>
              <Text style={styles.shortcutLabel}>Vouchers</Text>
            </View>
          </View>

          <View style={styles.pageDots}>
            <View style={styles.dotActive} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>My Orders</Text>
            <Pressable style={styles.sectionLinkRow}>
              <Text style={styles.sectionLink}>View All Orders</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
            </Pressable>
          </View>

          <View style={styles.orderTabsRow}>
            {orderTabs.map((t) => (
              <Pressable key={t.label} style={styles.orderTab}>
                <View style={styles.orderIcon}>{renderTabIcon(t)}</View>
                <Text style={styles.orderLabel}>{t.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Recently Viewed</Text>
            <Pressable style={styles.sectionLinkRow}>
              <Text style={styles.sectionLink}>View More</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
            </Pressable>
          </View>

          <View style={styles.recentRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.recentDesc}>Rediscover the delightful items{'\n'}you&apos;ve viewed recently!</Text>
              <Pressable style={styles.continueBtn}>
                <Text style={styles.continueBtnText}>Continue Shopping</Text>
              </Pressable>
            </View>
            <View style={styles.boxArt}>
              <View style={styles.boxBase} />
              <View style={styles.boxLid} />
              <View style={styles.boxItem} />
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.walletHeader}>
            <Text style={styles.sectionTitle}>Daraz Wallet</Text>
            <Ionicons name="eye-outline" size={18} color={COLORS.muted} />
          </View>

          <View style={styles.walletRow}>
            <View style={styles.walletCell}>
              <Text style={styles.walletCellTitle}>Daraz{'\n'}Wallet</Text>
              <Text style={styles.walletCellValue}>0</Text>
              <Text style={styles.activate}>Activate</Text>
            </View>
            <View style={styles.walletCell}>
              <Text style={styles.walletCellTitle}>Payment{'\n'}Options</Text>
              <Text style={styles.walletCellValue}>0</Text>
            </View>
            <View style={styles.walletCell}>
              <View style={styles.walletCellTop}>
                <Text style={styles.walletCellTitle}>Account</Text>
                <Ionicons name="settings-outline" size={18} color={COLORS.muted} />
              </View>
              <Text style={styles.walletCellValue}>0</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  bg: '#FFFFFF',
  card: '#FFFFFF',
  dark: '#111827',
  muted: '#6B7280',
  border: '#E5E7EB',
  orange: '#F97316',
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingBottom: 24, backgroundColor: '#F3F4F6' },

  profileTop: { padding: 16, backgroundColor: '#FCE7F3' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFace: { fontSize: 16, fontWeight: '900', color: '#2563EB', marginBottom: -4 },
  avatarSmile: { fontSize: 18, fontWeight: '900', color: '#2563EB' },
  avatarCam: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  username: { fontSize: 32, fontWeight: '900', color: '#374151' },
  statsLine: { marginTop: 2, fontSize: 14, fontWeight: '800', color: '#6B7280' },
  cameraTop: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },

  plantRow: { marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  plantTitle: { fontSize: 24, fontWeight: '900', color: COLORS.dark },
  growHere: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  growHereText: { color: COLORS.orange, fontWeight: '900', fontSize: 16 },

  featureRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  featureCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  featureHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  coinIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FEF3C7', alignItems: 'center', justifyContent: 'center' },
  freeIcon: { width: 24, height: 24, borderRadius: 6, backgroundColor: '#7C3AED', alignItems: 'center', justifyContent: 'center' },
  freeIconText: { color: '#fff', fontWeight: '900', fontSize: 10 },
  featureTitle: { fontSize: 16, fontWeight: '900', color: COLORS.dark },
  featureSub: { color: COLORS.dark, fontWeight: '800', marginBottom: 10 },
  featureSubRed: { color: '#EF4444', fontWeight: '900' },
  featureBtn: { alignSelf: 'flex-start', backgroundColor: COLORS.orange, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10 },
  featureBtnText: { color: '#fff', fontWeight: '900' },

  shortcutRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  shortcutItem: { alignItems: 'center', width: '23%' },
  shortcutIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  shortcutLabel: { marginTop: 8, fontWeight: '800', color: COLORS.dark },

  pageDots: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 10 },
  dotActive: { width: 18, height: 4, borderRadius: 2, backgroundColor: '#EF4444' },
  dot: { width: 18, height: 4, borderRadius: 2, backgroundColor: '#D1D5DB' },

  sectionCard: { backgroundColor: '#fff', marginTop: 10, marginHorizontal: 16, borderRadius: 14, padding: 14 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { fontSize: 22, fontWeight: '900', color: COLORS.dark },
  sectionLinkRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sectionLink: { color: COLORS.muted, fontWeight: '900', fontSize: 14 },

  orderTabsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  orderTab: { alignItems: 'center', width: '19%' },
  orderIcon: { marginBottom: 6 },
  orderLabel: { textAlign: 'center', fontWeight: '800', color: COLORS.dark },

  recentRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  recentDesc: { fontSize: 18, fontWeight: '900', color: '#374151', marginBottom: 12 },
  continueBtn: { alignSelf: 'flex-start', backgroundColor: COLORS.orange, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
  continueBtnText: { color: '#fff', fontWeight: '900' },
  boxArt: { width: 86, height: 70, alignItems: 'center', justifyContent: 'center' },
  boxBase: { position: 'absolute', bottom: 10, width: 76, height: 34, borderRadius: 8, backgroundColor: '#FCD34D' },
  boxLid: { position: 'absolute', top: 18, width: 80, height: 18, borderRadius: 8, backgroundColor: '#FDE68A' },
  boxItem: { position: 'absolute', right: 10, top: 10, width: 12, height: 12, borderRadius: 6, backgroundColor: '#F472B6' },

  walletHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  walletRow: { flexDirection: 'row', gap: 10 },
  walletCell: { flex: 1, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: COLORS.border },
  walletCellTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  walletCellTitle: { fontWeight: '900', color: COLORS.dark },
  walletCellValue: { marginTop: 8, fontSize: 18, fontWeight: '900', color: COLORS.dark },
  activate: { marginTop: 6, color: '#3B82F6', fontWeight: '900' },
});
