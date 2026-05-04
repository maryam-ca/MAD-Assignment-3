import { View, Text, ScrollView, Pressable, TextInput, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function CartScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.root}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.topRow}>
            <Text style={styles.title}>My Cart</Text>
            <Pressable style={styles.voucherPill}>
              <Text style={styles.voucherPillText}>View my voucher</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
            </Pressable>
            <Pressable style={styles.trashBtn}>
              <Ionicons name="trash-outline" size={22} color={COLORS.dark} />
            </Pressable>
          </View>

          {/* Store 1 */}
          <View style={styles.storeBlock}>
            <View style={styles.storeRow}>
              <Ionicons name="checkbox" size={22} color={COLORS.blue} />
              <Ionicons name="storefront-outline" size={18} color={COLORS.dark} />
              <Text style={styles.storeName}>Hania Collection (Lahore)</Text>
              <View style={{ flex: 1 }} />
              <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
            </View>

            <View style={styles.productRow}>
              <Ionicons name="checkbox" size={22} color={COLORS.blue} />

              <Image source={{ uri: 'https://picsum.photos/seed/p47/140/140' }} style={styles.productImg} />

              <View style={styles.productInfo}>
                <View style={styles.titleRow}>
                  <View style={styles.fiveFiveChip}>
                    <Text style={styles.fiveFiveText}>5.5</Text>
                  </View>
                  <Text style={styles.productTitle} numberOfLines={2}>
                    Original p47 headphone Wireless Earbuds Invisible Ultra Small Bluetooth...
                  </Text>
                </View>

                <Text style={styles.meta} numberOfLines={1}>
                  No Brand, Color Family:Black
                </Text>

                <View style={styles.bestRow}>
                  <View style={styles.bestPriceBadge}>
                    <Text style={styles.bestPriceText}>BEST PRICE</Text>
                  </View>
                  <Text style={styles.endsAt}>Ends at May 4 19:59:59</Text>
                </View>

                <View style={styles.priceQtyRow}>
                  <View>
                    <Text style={styles.price}>Rs. 788</Text>
                    <Text style={styles.original}>Rs. 3,000</Text>
                  </View>

                  <View style={styles.qty}>
                    <Pressable style={styles.qtyBtn}>
                      <Text style={styles.qtyBtnText}>-</Text>
                    </Pressable>
                    <View style={styles.qtyMid}>
                      <Text style={styles.qtyMidText}>1</Text>
                    </View>
                    <Pressable style={styles.qtyBtn}>
                      <Text style={styles.qtyBtnText}>+</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Store 2 */}
          <View style={styles.storeBlock}>
            <View style={styles.storeRow}>
              <Ionicons name="checkbox" size={22} color={COLORS.blue} />
              <Ionicons name="storefront-outline" size={18} color={COLORS.dark} />
              <Text style={styles.storeName}>THE_eSHOP</Text>
              <View style={{ flex: 1 }} />
              <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
            </View>

            <View style={styles.productRow}>
              <Ionicons name="checkbox" size={22} color={COLORS.blue} />

              <Image source={{ uri: 'https://picsum.photos/seed/airpro/140/140' }} style={styles.productImg} />

              <View style={styles.productInfo}>
                <Text style={styles.productTitle} numberOfLines={2}>
                  Earbuds Air Pro 3rd Gen TWS (True Wireless Stereo) Bluetooth Earbuds Du...
                </Text>
                <Text style={styles.meta} numberOfLines={1}>
                  No Brand, Color Family:Only Case
                </Text>

                <View style={styles.priceQtyRow}>
                  <View>
                    <Text style={styles.price}>Rs. 199</Text>
                    <Text style={styles.original}>Rs. 799</Text>
                  </View>

                  <View style={styles.qty}>
                    <Pressable style={styles.qtyBtn}>
                      <Text style={styles.qtyBtnText}>-</Text>
                    </Pressable>
                    <View style={styles.qtyMid}>
                      <Text style={styles.qtyMidText}>1</Text>
                    </View>
                    <Pressable style={styles.qtyBtn}>
                      <Text style={styles.qtyBtnText}>+</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.voucherField}>
            <TextInput placeholder="Enter Voucher Code" placeholderTextColor="#9CA3AF" style={styles.voucherInput} />
          </View>

          <View style={styles.suggestRow}>
            <View style={styles.suggestCard}>
              <Image source={{ uri: 'https://picsum.photos/seed/handgripper/400/400' }} style={styles.suggestImg} />
              <View style={styles.suggestStrip}>
                <View style={styles.suggestStripLeft}>
                  <Text style={styles.freeDelivery}>FREE DELIVERY</Text>
                </View>
                <View style={styles.suggestStripRight}>
                  <Text style={styles.coins}>COINS</Text>
                </View>
              </View>
              <View style={styles.suggestTitleRow}>
                <View style={styles.fiveFiveChipSmall}>
                  <Text style={styles.fiveFiveText}>5.5</Text>
                </View>
                <Text style={styles.suggestTitle} numberOfLines={1}>
                  Adjustable Hand G...
                </Text>
              </View>
            </View>

            <View style={styles.suggestCard}>
              <Image source={{ uri: 'https://picsum.photos/seed/bbcream2/400/400' }} style={styles.suggestImg} />
              <View style={styles.suggestTitleRow}>
                <View style={styles.fiveFiveChipSmall}>
                  <Text style={styles.fiveFiveText}>5.5</Text>
                </View>
                <Text style={styles.suggestTitle} numberOfLines={1}>
                  Loyi BB Cream SPF...
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.voucherReadyRow}>
            <View style={styles.voucherReadyLeft}>
              <View style={styles.percentDot}>
                <Text style={styles.percentDotText}>%</Text>
              </View>
              <Text style={styles.voucherReadyText}>7% OFF voucher is ready to be collected</Text>
            </View>
            <Pressable style={styles.collectOutline}>
              <Text style={styles.collectOutlineText}>Collect</Text>
            </Pressable>
          </View>
        </ScrollView>

        <View style={styles.checkoutBar}>
          <Ionicons name="checkbox" size={22} color={COLORS.blue} />
          <View style={styles.totals}>
            <View style={styles.subtotalRow}>
              <Text style={styles.subtotalLabel}>Subtotal:</Text>
              <Text style={styles.subtotalValue}>Rs. 987</Text>
              <Ionicons name="chevron-up" size={16} color={COLORS.muted} />
            </View>
            <Text style={styles.shipping}>Shipping Fee: Rs. 330</Text>
          </View>
          <Pressable style={styles.checkoutBtn}>
            <Text style={styles.checkoutBtnText}>Check Out(2)</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const COLORS = {
  bg: '#FFFFFF',
  dark: '#111827',
  muted: '#6B7280',
  line: '#E5E7EB',
  orange: '#F97316',
  blue: '#2563EB',
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  root: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { padding: 16, paddingBottom: 120 },

  topRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  title: { fontSize: 26, fontWeight: '900', color: COLORS.dark },
  voucherPill: {
    flex: 1,
    height: 38,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  voucherPillText: { color: COLORS.muted, fontWeight: '800' },
  trashBtn: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },

  storeBlock: { paddingVertical: 10, borderTopWidth: 1, borderTopColor: COLORS.line },
  storeRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 10 },
  storeName: { fontWeight: '900', color: COLORS.dark, fontSize: 18 },

  productRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', paddingBottom: 6 },
  productImg: { width: 84, height: 84, borderRadius: 10, backgroundColor: '#E5E7EB' },
  productInfo: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  fiveFiveChip: { backgroundColor: '#4F46E5', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginTop: 2 },
  fiveFiveText: { color: '#fff', fontWeight: '900', fontSize: 12 },
  productTitle: { flex: 1, fontWeight: '900', color: COLORS.dark },
  meta: { color: COLORS.muted, fontWeight: '800', marginTop: 4 },

  bestRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  bestPriceBadge: { backgroundColor: '#F97316', borderRadius: 4, paddingHorizontal: 10, paddingVertical: 4, flexDirection: 'row', alignItems: 'center', gap: 6 },
  bestPriceText: { color: '#fff', fontWeight: '900', fontSize: 12 },
  endsAt: { color: COLORS.muted, fontWeight: '800' },

  priceQtyRow: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  price: { color: COLORS.orange, fontWeight: '900', fontSize: 18 },
  original: { marginTop: 4, color: '#9CA3AF', textDecorationLine: 'line-through', fontWeight: '800' },
  qty: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.line, borderRadius: 8, overflow: 'hidden' },
  qtyBtn: { width: 34, height: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  qtyBtnText: { fontWeight: '900', color: COLORS.muted, fontSize: 16 },
  qtyMid: { width: 34, height: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  qtyMidText: { fontWeight: '900', color: COLORS.dark },

  voucherField: { backgroundColor: '#F3F4F6', borderRadius: 10, marginTop: 8, marginBottom: 12, paddingHorizontal: 12, paddingVertical: 12 },
  voucherInput: { color: COLORS.dark, fontWeight: '800' },

  suggestRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  suggestCard: { flex: 1, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.line },
  suggestImg: { width: '100%', height: 180, backgroundColor: '#E5E7EB' },
  suggestStrip: { flexDirection: 'row', position: 'absolute', left: 8, right: 8, bottom: 44, borderRadius: 10, overflow: 'hidden' },
  suggestStripLeft: { flex: 1, backgroundColor: '#DCFCE7', paddingVertical: 6, alignItems: 'center' },
  suggestStripRight: { width: 70, backgroundColor: '#FEF3C7', paddingVertical: 6, alignItems: 'center' },
  freeDelivery: { color: '#16A34A', fontWeight: '900', fontSize: 12 },
  coins: { color: '#F59E0B', fontWeight: '900', fontSize: 12 },
  suggestTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10 },
  fiveFiveChipSmall: { backgroundColor: '#4F46E5', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  suggestTitle: { fontWeight: '900', color: COLORS.dark, flex: 1 },

  voucherReadyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 10,
  },
  voucherReadyLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  percentDot: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#EF4444', alignItems: 'center', justifyContent: 'center' },
  percentDotText: { color: '#fff', fontWeight: '900' },
  voucherReadyText: { flex: 1, fontWeight: '900', color: COLORS.dark },
  collectOutline: { borderWidth: 1, borderColor: '#F43F5E', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  collectOutlineText: { color: '#F43F5E', fontWeight: '900' },

  checkoutBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  totals: { flex: 1 },
  subtotalRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  subtotalLabel: { color: COLORS.dark, fontWeight: '900' },
  subtotalValue: { color: COLORS.orange, fontWeight: '900' },
  shipping: { marginTop: 2, color: COLORS.muted, fontWeight: '800' },
  checkoutBtn: { backgroundColor: COLORS.orange, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12 },
  checkoutBtnText: { color: '#fff', fontWeight: '900' },
});
