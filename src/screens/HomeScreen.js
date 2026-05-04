import { View, Text, Image, ScrollView, Pressable, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Pressable style={styles.scanBtn} accessibilityLabel="Scan">
              <MaterialCommunityIcons name="line-scan" size={20} color="#111827" />
            </Pressable>

            <TextInput value="airpods" editable={false} style={styles.searchText} />

            <Pressable style={styles.cameraBtn} accessibilityLabel="Camera">
              <Ionicons name="camera-outline" size={18} color="#6B7280" />
            </Pressable>

            <Pressable style={styles.searchBtn}>
              <Text style={styles.searchBtnText}>Search</Text>
            </Pressable>
          </View>

          <Pressable style={styles.payPill}>
            <Text style={styles.payText}>Pay</Text>
          </Pressable>
        </View>

        {/* Safe/Fast/Return bar */}
        <View style={styles.trustBar}>
          <View style={styles.trustItem}>
            <Ionicons name="shield-checkmark-outline" size={16} color="#fff" />
            <Text style={styles.trustText}>Safe Payment</Text>
          </View>
          <View style={styles.trustDivider} />
          <View style={styles.trustItem}>
            <Ionicons name="rocket-outline" size={16} color="#fff" />
            <Text style={styles.trustText}>Fast Delivery</Text>
          </View>
          <View style={styles.trustDivider} />
          <View style={styles.trustItem}>
            <Ionicons name="return-up-back-outline" size={16} color="#fff" />
            <Text style={styles.trustText}>Free Return</Text>
          </View>
        </View>

        {/* Quick icons row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickRow}
          style={styles.quickScroll}
        >
          <Pressable style={styles.collectCard}>
            <View style={styles.collectLeft}>
              <View style={styles.collectBadge}>
                <Text style={styles.collectBadgeText}>COLLECT{'\n'}COIN</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.collectTitle}>Earn{'\n'}Coins</Text>
                <View style={styles.collectCtaRow}>
                  <Text style={styles.collectCta}>Click to Collect</Text>
                  <Feather name="chevron-right" size={16} color={COLORS.orange} />
                </View>
              </View>
            </View>
          </Pressable>

          <Pressable style={styles.iconItem}>
            <View style={[styles.iconBox, { backgroundColor: '#FACC15' }]}>
              <Text style={styles.iconBoxText}>CHOICE</Text>
            </View>
            <Text style={styles.iconLabel}>Everyday{'\n'}Low Price</Text>
          </Pressable>

          <Pressable style={styles.iconItem}>
            <View style={[styles.iconBox, { backgroundColor: '#10B981' }]}>
              <MaterialCommunityIcons name="truck-fast-outline" size={26} color="#fff" />
            </View>
            <Text style={styles.iconLabel}>Free{'\n'}Delivery</Text>
          </Pressable>

          <Pressable style={styles.iconItem}>
            <View style={[styles.iconBox, { backgroundColor: '#22C55E' }]}>
              <Text style={styles.iconBoxText}>FREE</Text>
            </View>
            <Text style={styles.iconLabel}>Daraz{'\n'}Freebie</Text>
          </Pressable>

          <Pressable style={styles.iconItem}>
            <View style={[styles.iconBox, { backgroundColor: '#8B5CF6' }]}>
              <Ionicons name="phone-portrait-outline" size={24} color="#fff" />
            </View>
            <Text style={styles.iconLabel}>Official{'\n'}Mobile</Text>
          </Pressable>

          <Pressable style={styles.iconItem}>
            <View style={[styles.iconBox, { backgroundColor: '#F472B6' }]}>
              <Ionicons name="grid-outline" size={24} color="#fff" />
            </View>
            <Text style={styles.iconLabel}>Bea</Text>
          </Pressable>
        </ScrollView>

        {/* Voucher banner */}
        <View style={styles.voucherBar}>
          <View style={[styles.voucherCol, styles.voucherColLeft]}>
            <Text style={styles.voucherTitle}>Up to Rs. 250</Text>
            <Text style={styles.voucherSub}>New User Exclusive</Text>
          </View>
          <View style={styles.voucherDivider} />
          <View style={[styles.voucherCol, styles.voucherColMid]}>
            <Text style={[styles.voucherTitle, { color: '#0EA5A4' }]}>Rs.320</Text>
            <Text style={styles.voucherSub}>Save on Delivery</Text>
          </View>
          <View style={styles.voucherColRight}>
            <Pressable style={styles.collectAllBtn}>
              <Text style={styles.collectAllBtnText}>Collect All</Text>
            </Pressable>
          </View>
        </View>

        {/* Discounts banner */}
        <View style={styles.discountsBanner}>
          <Text style={styles.discountsTopChip}>BIG EID SALE{'\n'}GET THE BIG ONE!</Text>
          <Text style={styles.discountsTitle}>Discounts Up to 70%</Text>
          <Ionicons name="gift-outline" size={22} color="#111827" style={styles.discountsGift} />
        </View>

        {/* 3 promo cards */}
        <View style={styles.promoRow}>
          <View style={[styles.promoCard, { backgroundColor: '#111827' }]}>
            <Text style={styles.promoCardTextWhite}>Shop &amp; Win</Text>
          </View>

          <View style={[styles.promoCard, { backgroundColor: '#FDE68A' }]}>
            <Text style={styles.promoCardTextDark}>5.5 Big Eid{'\n'}Sale</Text>
            <View style={styles.promoArrow}>
              <Feather name="chevron-right" size={18} color="#111827" />
            </View>
          </View>

          <View style={[styles.promoCard, { backgroundColor: '#111827' }]}>
            <Text style={styles.promoCardTextWhite}>Mega Deals</Text>
          </View>
        </View>

        {/* Flash sale bar */}
        <View style={styles.flashRow}>
          <View style={styles.flashTitleRow}>
            <Text style={styles.flashTitle}>Fla</Text>
            <Ionicons name="flash" size={18} color={COLORS.orange} style={{ marginBottom: 1 }} />
            <Text style={styles.flashTitle}>h Sale</Text>
          </View>
          <View style={styles.timerRow}>
            <View style={styles.timerBox}>
              <Text style={styles.timerBoxText}>00</Text>
            </View>
            <Text style={styles.timerColon}>:</Text>
            <View style={styles.timerBox}>
              <Text style={styles.timerBoxText}>42</Text>
            </View>
            <Text style={styles.timerColon}>:</Text>
            <View style={styles.timerBox}>
              <Text style={styles.timerBoxText}>41</Text>
            </View>
          </View>
          <Pressable style={styles.shopMore}>
            <View style={styles.fiveFiveChip}>
              <Text style={styles.fiveFiveText}>5.5</Text>
            </View>
            <Text style={styles.shopMoreText}>Shop More</Text>
            <Feather name="chevron-right" size={18} color="#111827" />
          </Pressable>
        </View>

        {/* Products row */}
        <View style={styles.productRow}>
          <Pressable style={styles.productCard} onPress={() => navigation.navigate('Product')}>
            <Image source={{ uri: 'https://picsum.photos/seed/knorr2/300/300' }} style={styles.productImg} />
            <View style={styles.productBottom}>
              <Text style={styles.productPrice}>Rs.87</Text>
              <View style={styles.discountPill}>
                <Text style={styles.discountPillText}>-3%</Text>
              </View>
            </View>
          </Pressable>

          <Pressable style={styles.productCard} onPress={() => navigation.navigate('Product')}>
            <Image source={{ uri: 'https://picsum.photos/seed/cleaner/300/300' }} style={styles.productImg} />
            <View style={styles.onlyOverlay}>
              <Text style={styles.onlyOverlayText}>Only 10 left</Text>
            </View>
            <View style={styles.productBottom}>
              <Text style={styles.productPrice}>Rs.325</Text>
              <View style={styles.discountPill}>
                <Text style={styles.discountPillText}>-59%</Text>
              </View>
            </View>
          </Pressable>

          <Pressable style={styles.productCard} onPress={() => navigation.navigate('Product')}>
            <Image source={{ uri: 'https://picsum.photos/seed/organizer/300/300' }} style={styles.productImg} />
            <View style={styles.onlyOverlay}>
              <Text style={styles.onlyOverlayText}>Only 1 left</Text>
            </View>
            <View style={styles.productBottom}>
              <Text style={styles.productPrice}>Rs.320</Text>
              <View style={styles.discountPill}>
                <Text style={styles.discountPillText}>-36%</Text>
              </View>
            </View>
          </Pressable>
        </View>

        {/* Choice / buy any */}
        <View style={styles.choiceRow}>
          <View style={styles.choiceChip}>
            <Text style={styles.choiceChipText}>CHOICE</Text>
          </View>
          <Text style={styles.choiceBuyText}>
            Buy Any<Text style={{ color: COLORS.blue }}>3</Text>
          </Text>
          <View style={{ flex: 1 }} />
          <View style={styles.freeDeliveryChip}>
            <MaterialCommunityIcons name="truck-fast-outline" size={16} color="#10B981" />
            <Text style={styles.freeDeliveryText}>FREE</Text>
          </View>
          <View style={styles.fiveFiveChipSmall}>
            <Text style={styles.fiveFiveTextSmall}>5.5</Text>
          </View>
          <Text style={styles.shopNowText}>Shop Now | Free Gift</Text>
          <Feather name="chevron-right" size={16} color="#111827" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  orange: '#F97316',
  blue: '#2563EB',
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 12, paddingBottom: 24 },

  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E11D48',
    borderRadius: 14,
    paddingLeft: 8,
    paddingRight: 6,
    height: 46,
    backgroundColor: '#fff',
  },
  scanBtn: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  searchText: { flex: 1, fontSize: 18, fontWeight: '900', color: '#111827', paddingVertical: 0 },
  cameraBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  searchBtn: { backgroundColor: '#E11D48', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 },
  searchBtnText: { color: '#fff', fontWeight: '900' },
  payPill: { backgroundColor: '#059669', paddingHorizontal: 10, paddingVertical: 10, borderRadius: 10 },
  payText: { color: '#fff', fontWeight: '900' },

  trustBar: {
    backgroundColor: '#4B5563',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  trustItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  trustText: { color: '#fff', fontWeight: '900' },
  trustDivider: { width: 1, height: 18, backgroundColor: 'rgba(255,255,255,0.35)' },

  quickScroll: { marginBottom: 10 },
  quickRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingRight: 12 },
  collectCard: {
    width: 170,
    backgroundColor: '#FFFBEB',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  collectLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  collectBadge: { width: 54, height: 54, borderRadius: 14, backgroundColor: '#F59E0B', alignItems: 'center', justifyContent: 'center' },
  collectBadgeText: { color: '#fff', fontWeight: '900', fontSize: 12, textAlign: 'center', lineHeight: 14 },
  collectTitle: { fontSize: 16, fontWeight: '900', color: '#111827' },
  collectCtaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  collectCta: { color: COLORS.orange, fontWeight: '900' },

  iconItem: { width: 70, alignItems: 'center', gap: 6 },
  iconBox: { width: 54, height: 54, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  iconBoxText: { color: '#111827', fontWeight: '900', fontSize: 12 },
  iconLabel: { textAlign: 'center', fontSize: 12.5, color: '#111827', fontWeight: '800', lineHeight: 14 },

  voucherBar: {
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 10,
  },
  voucherCol: { flex: 1, paddingVertical: 10, paddingHorizontal: 12 },
  voucherColLeft: { backgroundColor: '#FFF1F2' },
  voucherColMid: { backgroundColor: '#ECFEFF' },
  voucherColRight: { backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 10 },
  voucherTitle: { fontWeight: '900', fontSize: 16, color: '#E11D48' },
  voucherSub: { marginTop: 2, fontWeight: '800', color: '#6B7280' },
  voucherDivider: { width: 1, backgroundColor: '#E5E7EB' },
  collectAllBtn: { backgroundColor: '#F97316', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
  collectAllBtnText: { color: '#fff', fontWeight: '900' },

  discountsBanner: {
    borderRadius: 14,
    backgroundColor: '#F59E0B',
    padding: 14,
    marginBottom: 10,
    overflow: 'hidden',
    minHeight: 90,
  },
  discountsTopChip: { color: '#fff', fontWeight: '900', fontSize: 10, opacity: 0.95 },
  discountsTitle: { marginTop: 4, fontSize: 22, fontWeight: '900', color: '#111827' },
  discountsGift: { position: 'absolute', right: 14, top: 18, fontSize: 22 },

  promoRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  promoCard: { flex: 1, borderRadius: 14, height: 96, alignItems: 'center', justifyContent: 'center' },
  promoCardTextWhite: { color: '#fff', fontWeight: '900', fontSize: 16 },
  promoCardTextDark: { color: '#111827', fontWeight: '900', fontSize: 14, textAlign: 'center' },
  promoArrow: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  flashRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  flashTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  flashTitle: { fontSize: 22, fontWeight: '900', color: '#111827' },
  timerRow: { flexDirection: 'row', alignItems: 'center' },
  timerBox: { backgroundColor: '#F43F5E', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, minWidth: 32, alignItems: 'center' },
  timerBoxText: { color: '#fff', fontWeight: '900' },
  timerColon: { marginHorizontal: 4, fontWeight: '900', color: '#111827' },
  shopMore: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  fiveFiveChip: { backgroundColor: '#FEF3C7', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2, borderWidth: 1, borderColor: '#F59E0B' },
  fiveFiveText: { fontWeight: '900', color: '#7C2D12', fontSize: 12 },
  shopMoreText: { fontWeight: '900', color: '#111827' },

  productRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  productCard: { flex: 1, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB' },
  productImg: { width: '100%', height: 140, backgroundColor: '#F3F4F6' },
  onlyOverlay: { position: 'absolute', left: 0, right: 0, top: 112, height: 28, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' },
  onlyOverlayText: { color: '#fff', fontWeight: '900' },
  productBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10, paddingVertical: 10 },
  productPrice: { color: '#F43F5E', fontWeight: '900', fontSize: 16 },
  discountPill: { backgroundColor: '#F43F5E', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  discountPillText: { color: '#fff', fontWeight: '900' },

  choiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
  },
  choiceChip: { backgroundColor: '#FACC15', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  choiceChipText: { fontWeight: '900', color: '#111827' },
  choiceBuyText: { fontWeight: '900', fontSize: 18, color: '#111827' },
  freeDeliveryChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  freeDeliveryText: { fontWeight: '900', color: '#10B981' },
  fiveFiveChipSmall: { backgroundColor: '#FEF3C7', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2, borderWidth: 1, borderColor: '#F59E0B' },
  fiveFiveTextSmall: { fontWeight: '900', color: '#7C2D12', fontSize: 12 },
  shopNowText: { fontWeight: '900', color: '#111827' },
});
