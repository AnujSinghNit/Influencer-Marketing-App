import React, { useContext } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePosts } from '../hooks/usePosts';
import { FavoritesContext } from '../context/FavoritesContext';
import CampaignPostCard from '../components/CampaignPostCard';
import { COLORS, SPACING, RADIUS } from '../utils/theme';
import { formatFollowers } from '../utils/formatters';

const InfoRow = ({ emoji, label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoEmoji}>{emoji}</Text>
    <View style={styles.infoContent}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const StatBox = ({ value, label, color }) => (
  <View style={styles.statBox}>
    <Text style={[styles.statValue, color && { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const InfluencerDetailScreen = ({ route, navigation }) => {
  const { influencer } = route.params;
  const { posts, loading: postsLoading } = usePosts(influencer.id);
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const favorited = isFavorite(influencer.id);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Custom Header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle} numberOfLines={1}>Profile</Text>
        <TouchableOpacity
          onPress={() => toggleFavorite(influencer.id)}
          style={styles.favBtn}
        >
          <Text style={styles.favIcon}>{favorited ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: influencer.profileImage }} style={styles.avatar} />
          <Text style={styles.name}>{influencer.name}</Text>
          <Text style={styles.username}>{influencer.username}</Text>
          {favorited && (
            <View style={styles.favBadge}>
              <Text style={styles.favBadgeText}>⭐ Favorited</Text>
            </View>
          )}
        </View>

        {/* Stats Row */}
        <View style={styles.statsCard}>
          <StatBox
            value={formatFollowers(influencer.followers)}
            label="Followers"
            color={COLORS.primary}
          />
          <View style={styles.statDivider} />
          <StatBox
            value={`${influencer.engagementRate}%`}
            label="Engagement"
            color={COLORS.accent}
          />
          <View style={styles.statDivider} />
          <StatBox
            value={`${influencer.age} yrs`}
            label="Age"
            color={COLORS.secondary}
          />
        </View>

        {/* Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 Personal Info</Text>
          <View style={styles.infoCard}>
            <InfoRow emoji="📍" label="Location" value={`${influencer.city}, ${influencer.country}`} />
            <View style={styles.rowDivider} />
            <InfoRow emoji="✉️" label="Email" value={influencer.email} />
            <View style={styles.rowDivider} />
            <InfoRow emoji="📞" label="Phone" value={influencer.phone} />
            <View style={styles.rowDivider} />
            <InfoRow emoji="🌍" label="Nationality" value={influencer.nationality} />
            <View style={styles.rowDivider} />
            <InfoRow emoji="🧬" label="Gender" value={influencer.gender.charAt(0).toUpperCase() + influencer.gender.slice(1)} />
          </View>
        </View>

        {/* Campaign Posts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📣 Recent Campaigns</Text>
          {postsLoading ? (
            <View style={styles.postsLoading}>
              <ActivityIndicator color={COLORS.primary} />
              <Text style={styles.postsLoadingText}>Loading campaigns...</Text>
            </View>
          ) : posts.length > 0 ? (
            posts.map((post, index) => (
              <CampaignPostCard key={post.id} post={post} index={index} />
            ))
          ) : (
            <Text style={styles.noPosts}>No campaigns found.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topBar: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '600',
    lineHeight: 22,
  },
  topBarTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
  },
  favBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favIcon: {
    fontSize: 20,
    color: COLORS.star,
  },
  hero: {
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    paddingBottom: SPACING.xl,
    paddingTop: SPACING.sm,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  username: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SPACING.xs,
  },
  favBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    marginTop: SPACING.xs,
  },
  favBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    alignSelf: 'stretch',
  },
  section: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm + 2,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.sm + 2,
  },
  infoEmoji: {
    fontSize: 18,
    width: 30,
  },
  infoContent: {
    flex: 1,
    marginLeft: SPACING.xs,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
    marginTop: 1,
  },
  rowDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.sm,
  },
  postsLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    padding: SPACING.md,
  },
  postsLoadingText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  noPosts: {
    color: COLORS.textMuted,
    textAlign: 'center',
    padding: SPACING.md,
  },
});

export default InfluencerDetailScreen;
