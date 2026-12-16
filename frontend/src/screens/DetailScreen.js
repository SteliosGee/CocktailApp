import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, SafeAreaView,
  StatusBar, ActivityIndicator, Alert, Dimensions, Image, Clipboard,
  Modal, Share as RNShare, Platform, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dataService } from '../services/dataService';
import { useAuth } from '../context/AppContext';
import { useTheme, makeStyles } from '../context/ThemeContext';
import { convertQuantity, formatQuantity } from '../utils/units';
import IngredientIcon from '../components/IngredientIcon';
import CocktailSvgIcon from '../components/CocktailSvgIcon';
import ShareCard, { getShareCardWidth } from '../components/ShareCard';
import { s } from '../utils/responsive';
import { useLanguage } from '../i18n/LanguageContext';
import { translateCocktail } from '../utils/translateCocktail';
import { translateIngredient } from '../i18n/ingredientTranslations';

const { width, height } = Dimensions.get('window');
const INGREDIENT_SIZE = (width - s(80)) / 3;
const WATERMARK_ICON = require('../../assets/watermark-cocktail.png');
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.steliosgee.cocktailapp';

const useStyles = makeStyles((c, g, isDark) => ({
  safeArea: { flex: 1, backgroundColor: c.backgroundGray },
  container: { flex: 1, backgroundColor: c.backgroundGray },
  centered: { alignItems: 'center', justifyContent: 'center' },
  backBtn: {
    position: 'absolute',
    top: 12,
    left: 16,
    zIndex: 10,
  },
  backBtnBg: {
    width: s(40),
    height: s(40),
    borderRadius: 12,
    backgroundColor: c.surfaceOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  scroll: { paddingBottom: s(40) },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: s(30),
    marginBottom: 0,
  },
  heroIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImageWrap: {
    width: s(168),
    height: s(168),
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: s(168),
    height: s(168),
  },
  shareBtn: {
    width: s(44),
    height: s(44),
    borderRadius: s(22),
    backgroundColor: c.surfaceOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: s(8),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  infoSection: {
    backgroundColor: c.backgroundGray,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -16,
    paddingHorizontal: s(20),
    paddingTop: s(24),
    paddingBottom: s(16),
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: s(10),
  },
  name: {
    fontSize: s(26),
    fontWeight: '800',
    color: c.text,
    flex: 1,
    letterSpacing: -0.5,
  },
  favBtn: { padding: s(6), marginLeft: s(8) },
  desc: {
    fontSize: s(14),
    color: c.textLight,
    lineHeight: 21,
    marginBottom: s(14),
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: c.primaryAlpha,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: s(12),
    color: c.primaryDark,
    fontWeight: '600',
  },
  watermarkWrap: {
    position: 'absolute',
    top: s(450),
    right: -s(46),
    width: s(250),
    height: s(250),
    opacity: isDark ? 0.1 : 0.16,
    transform: [{ rotate: '10deg' }],
    zIndex: 0,
  },
  watermarkIcon: {
    width: s(250),
    height: s(250),
  },
  section: {
    paddingHorizontal: s(20),
    marginBottom: s(24),
    position: 'relative',
    zIndex: 1,
  },
  sectionTitle: {
    fontSize: s(18),
    fontWeight: '700',
    color: c.text,
    marginBottom: s(14),
    letterSpacing: -0.3,
  },
  ingredientsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: s(14),
    rowGap: s(18),
  },
  ingredientItem: {
    width: INGREDIENT_SIZE,
    alignItems: 'center',
  },
  ingredientCard: {
    width: INGREDIENT_SIZE,
    height: s(94),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.primary,
    borderRadius: s(14),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    paddingHorizontal: s(6),
    paddingVertical: s(8),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },
  ingredientName: {
    fontSize: s(12),
    fontWeight: '700',
    color: c.white,
    textAlign: 'center',
    marginTop: s(4),
  },
  qtyBadge: {
    marginTop: 0,
    backgroundColor: c.qtyBadge,
    borderRadius: s(6),
    paddingHorizontal: s(10),
    paddingVertical: s(2),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  qtyText: {
    fontSize: s(10),
    color: c.white,
    fontWeight: '700',
  },
  stepsContainer: {
    paddingLeft: 4,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 0,
  },
  stepIndicator: {
    alignItems: 'center',
    width: s(32),
    marginRight: s(14),
  },
  stepNum: {
    width: s(28),
    height: s(28),
    borderRadius: 14,
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  stepNumText: {
    fontSize: s(12),
    fontWeight: '700',
    color: c.white,
  },
  stepLine: {
    width: s(2),
    flex: 1,
    backgroundColor: c.primaryAlphaStrong,
    marginVertical: 4,
    minHeight: 16,
  },
  stepContent: {
    flex: 1,
    backgroundColor: c.surfaceCard,
    borderRadius: 12,
    paddingHorizontal: s(14),
    paddingVertical: s(12),
    marginBottom: s(10),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  stepText: {
    fontSize: s(14),
    color: c.textLight,
    lineHeight: 21,
  },
  bottomSpacer: { height: s(20) },
  errorTitle: {
    fontSize: s(18),
    fontWeight: '600',
    color: c.text,
    marginTop: s(12),
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: s(16),
    backgroundColor: c.primary,
    paddingHorizontal: s(24),
    paddingVertical: s(12),
    borderRadius: 12,
  },
  retryBtnText: { color: c.white, fontSize: s(14), fontWeight: '600' },

  // Share sheet
  shareOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  shareSheet: {
    backgroundColor: c.backgroundGray,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '92%',
    paddingTop: s(8),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 16,
  },
  shareHandle: {
    alignSelf: 'center',
    width: s(38),
    height: s(4),
    borderRadius: s(2),
    backgroundColor: c.border,
    marginBottom: s(6),
  },
  shareHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: s(20),
    paddingBottom: s(10),
  },
  shareTitle: {
    fontSize: s(18),
    fontWeight: '800',
    color: c.text,
    letterSpacing: -0.3,
  },
  shareClose: {
    width: s(34),
    height: s(34),
    borderRadius: s(17),
    backgroundColor: c.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: c.borderLight,
  },
  sharePreviewScroll: {
    flexGrow: 0,
    flexShrink: 1,
    maxHeight: height * 0.6,
  },
  sharePreviewContent: {
    alignItems: 'center',
    paddingHorizontal: s(12),
    paddingTop: s(8),
    paddingBottom: s(20),
  },
  shareCardShadow: {
    borderRadius: 26,
    backgroundColor: '#FBF8F3',
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: isDark ? 0.5 : 0.18,
    shadowRadius: 18,
    elevation: 8,
  },
  shareCardCapture: {
    borderRadius: 26,
    overflow: 'hidden',
  },
  shareActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    paddingHorizontal: s(20),
    paddingTop: s(12),
    paddingBottom: s(16),
    borderTopWidth: 1,
    borderTopColor: c.borderLight,
    backgroundColor: c.backgroundGray,
  },
  sharePrimaryBtn: {
    flex: 1.25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(7),
    height: s(50),
    borderRadius: s(14),
    backgroundColor: c.primary,
    shadowColor: c.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  sharePrimaryBtnText: {
    color: c.white,
    fontSize: s(14.5),
    fontWeight: '700',
  },
  shareSecondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(6),
    height: s(50),
    borderRadius: s(14),
    backgroundColor: c.surface,
    borderWidth: 1,
    borderColor: c.border,
  },
  shareSecondaryBtnText: {
    color: c.text,
    fontSize: s(13.5),
    fontWeight: '600',
  },
}));

const DetailScreen = ({ route, navigation }) => {
  const { cocktailId } = route.params;
  const { units } = useAuth();
  const { colors: c, gradients: g, isDark } = useTheme();
  const { t, language } = useLanguage();
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const [cocktail, setCocktail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [toggleLoading, setToggleLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [shareVisible, setShareVisible] = useState(false);
  const [sharingImage, setSharingImage] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => { fetchCocktail(); }, [cocktailId]);

  const fetchCocktail = async () => {
    try {
      const response = await dataService.getById(cocktailId);
      const data = response.data;
      setCocktail(data);
      setFetchError(null);
      if (data.is_favorited !== undefined) {
        setIsFavorite(data.is_favorited);
        setFavoriteId(data.favorite_id || null);
      }
    } catch (error) {
      setFetchError(t('failedLoadDetails'));
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    setToggleLoading(true);
    try {
      if (isFavorite && favoriteId) {
        await dataService.removeFavorite(favoriteId);
        setIsFavorite(false);
        setFavoriteId(null);
      } else {
        const response = await dataService.addFavorite(cocktailId);
        setIsFavorite(true);
        setFavoriteId(response.data.id);
      }
    } catch (error) {
      Alert.alert(t('error'), t('failedUpdateFavs'));
    } finally {
      setToggleLoading(false);
    }
  };

  const parseSteps = (steps) => {
    if (!steps) return [];
    if (Array.isArray(steps)) return steps;
    return steps
      .split(/\n/)
      .map((s) => s.trim().replace(/^\d+[\.\)]\s*/, '').trim())
      .filter(Boolean);
  };

  const openShare = () => setShareVisible(true);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.container, styles.centered]}>
          <ActivityIndicator size="large" color={c.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (fetchError) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.container, styles.centered]}>
          <Ionicons name="alert-circle-outline" size={48} color={c.error} />
          <Text style={{ fontSize: s(16), color: c.error, marginTop: 12 }}>{fetchError}</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 16 }}>
            <Text style={{ fontSize: s(14), color: c.primary }}>{t('goBack')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!cocktail) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.container, styles.centered]}>
          <Ionicons name="alert-circle-outline" size={48} color={c.textMuted} />
          <Text style={styles.errorTitle}>{t('cocktailNotFound')}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.retryBtnText}>{t('goBack')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const tc = translateCocktail(cocktail, language) || cocktail;
  const steps = parseSteps(tc?.steps);

  const shareIngredients = (cocktail.cocktail_ingredients || []).map((item, index) => {
    const rawName = item.ingredient?.name || item.name || '';
    const converted = convertQuantity(item.quantity, item.unit, units);
    return {
      key: item.id ?? `${rawName}-${index}`,
      iconName: rawName,
      name: language === 'el' ? translateIngredient(rawName) : rawName,
      qty: item.quantity || item.quantity === 0
        ? formatQuantity(converted.quantity, converted.unit)
        : '',
    };
  });

  const buildShareText = () => {
    const lines = [tc.name];
    if (tc.description) lines.push(tc.description);
    const shareSpirit = cocktail.is_alcoholic === false
      ? t('nonAlcoholic')
      : (tc.base_spirit && !['none', 'n/a'].includes(String(tc.base_spirit).trim().toLowerCase())
        ? tc.base_spirit
        : '');
    if (shareSpirit) lines.push('', shareSpirit);
    if (shareIngredients.length > 0) {
      lines.push('', `${t('ingredients')}:`);
      shareIngredients.forEach((ing) => {
        lines.push(`• ${ing.qty ? `${ing.qty} ` : ''}${ing.name}`);
      });
    }
    if (steps.length > 0) {
      lines.push('', `${t('preparation')}:`);
      steps.forEach((step, index) => lines.push(`${index + 1}. ${step}`));
    }
    lines.push('', 'MixLab: Cocktail Recipes', PLAY_STORE_URL);
    return lines.join('\n');
  };

  const copyShareText = async (message) => {
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
        Alert.alert(t('copied'), t('copiedToClipboard'));
        return true;
      }
    } catch {}
    try {
      if (Platform.OS === 'web' && typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = message;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (copied) {
          Alert.alert(t('copied'), t('copiedToClipboard'));
          return true;
        }
      }
    } catch {}
    try {
      if (Clipboard && typeof Clipboard.setString === 'function') {
        await Clipboard.setString(message);
        Alert.alert(t('copied'), t('copiedToClipboard'));
        return true;
      }
    } catch {}
    return false;
  };

  const handleShareText = async () => {
    const message = buildShareText();
    if (Platform.OS === 'web') {
      const copied = await copyShareText(message);
      if (!copied) Alert.alert(t('error'), t('shareUnavailable'));
      return;
    }
    try {
      if (RNShare && typeof RNShare.share === 'function') {
        await RNShare.share({ message, title: tc.name });
        return;
      }
    } catch {}
    const copied = await copyShareText(message);
    if (!copied) Alert.alert(t('error'), t('shareUnavailable'));
  };

  const handleShareImage = async () => {
    if (!cardRef.current || sharingImage) return;
    setSharingImage(true);
    try {
      const uri = await captureRef(cardRef, { format: 'png', quality: 1, result: 'tmpfile' });
      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert(t('error'), t('shareUnavailable'));
        return;
      }
      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        UTI: 'public.png',
        dialogTitle: tc.name,
      });
    } catch (e) {
      Alert.alert(t('error'), t('shareImageFailed'));
    } finally {
      setSharingImage(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden />
      <View style={styles.container}>
        <View style={styles.watermarkWrap} pointerEvents="none">
          <Image source={WATERMARK_ICON} style={styles.watermarkIcon} resizeMode="contain" />
        </View>

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <View style={styles.backBtnBg}>
            <Ionicons name="chevron-back" size={22} color={c.text} />
          </View>
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <LinearGradient
            colors={g.hero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroSection}
          >
            {cocktail.image_url ? (
              <View style={styles.heroImageWrap}>
                <Image source={cocktail.image_url} style={styles.heroImage} resizeMode="contain" />
              </View>
            ) : (
              <View style={styles.heroIconWrap}>
                <CocktailSvgIcon name={cocktail.name} icon={cocktail.icon} size={s(150)} />
              </View>
            )}
          </LinearGradient>

          <View style={styles.infoSection}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{tc.name}</Text>
              <TouchableOpacity onPress={toggleFavorite} disabled={toggleLoading} style={styles.favBtn}>
                {toggleLoading ? (
                  <ActivityIndicator size="small" color={c.primary} />
                ) : (
                  <Ionicons
                    name={isFavorite ? 'star' : 'star-outline'}
                    size={26}
                    color={isFavorite ? c.star : c.starEmpty}
                  />
                )}
              </TouchableOpacity>
              <TouchableOpacity onPress={openShare} style={styles.shareBtn} accessibilityLabel={t('shareRecipe')}>
                <Ionicons name="share-social" size={24} color={c.text} />
              </TouchableOpacity>
            </View>

            {(tc.description || !cocktail.is_custom) && (
              <Text style={styles.desc}>{tc.description || t('classicFallback')}</Text>
            )}

            <View style={styles.badgeRow}>
              {cocktail.base_spirit && !['none', 'n/a'].includes(String(cocktail.base_spirit).trim().toLowerCase()) ? (
                <View style={styles.badge}>
                  <Ionicons name="wine" size={14} color={c.primaryDark} />
                  <Text style={styles.badgeText}>{tc.base_spirit}</Text>
                </View>
              ) : null}
              {cocktail.preparation_time > 0 && (
                <View style={styles.badge}>
                  <Ionicons name="time-outline" size={14} color={c.primaryDark} />
                  <Text style={styles.badgeText}>{cocktail.preparation_time}{t('min')}</Text>
                </View>
              )}
              {cocktail.cocktail_ingredients?.length > 0 && (
                <View style={styles.badge}>
                  <Ionicons name="list" size={14} color={c.primaryDark} />
                  <Text style={styles.badgeText}>{cocktail.cocktail_ingredients?.length}{t('items')}</Text>
                </View>
              )}
            </View>
          </View>

          {cocktail.cocktail_ingredients?.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('ingredients')}</Text>
              <View style={styles.ingredientsGrid}>
                {cocktail.cocktail_ingredients.map((item, index) => {
                  const converted = convertQuantity(item.quantity, item.unit, units);
                  const qtyLabel = formatQuantity(converted.quantity, converted.unit);
                  return (
                    <View key={item.id ?? index} style={styles.ingredientItem}>
                      <View style={styles.ingredientCard}>
                        <IngredientIcon name={item.ingredient?.name || item.name} size={s(46)} />
                        <Text style={styles.ingredientName} numberOfLines={2}>
                          {language === 'el' ? translateIngredient(item.ingredient?.name || item.name) : (item.ingredient?.name || item.name)}
                        </Text>
                      </View>
                      {!!qtyLabel && (
                        <View style={styles.qtyBadge}>
                          <Text style={styles.qtyText}>{qtyLabel}</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            </View>
          )}

          {steps.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('preparation')}</Text>
              <View style={styles.stepsContainer}>
                {steps.map((step, index) => (
                  <View key={index} style={styles.stepItem}>
                    <View style={styles.stepIndicator}>
                      <View style={styles.stepNum}>
                        <Text style={styles.stepNumText}>{index + 1}</Text>
                      </View>
                      {index < steps.length - 1 && <View style={styles.stepLine} />}
                    </View>
                    <View style={styles.stepContent}>
                      <Text style={styles.stepText}>{step}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.bottomSpacer} />
        </ScrollView>

        <Modal
          visible={shareVisible}
          transparent
          animationType="slide"
          statusBarTranslucent
          onRequestClose={() => setShareVisible(false)}
        >
          <View style={styles.shareOverlay}>
            <TouchableOpacity
              style={StyleSheet.absoluteFill}
              activeOpacity={1}
              onPress={() => setShareVisible(false)}
            />
            <View style={styles.shareSheet}>
              <View style={styles.shareHandle} />
              <View style={styles.shareHeader}>
                <Text style={styles.shareTitle}>{t('shareRecipe')}</Text>
                <TouchableOpacity
                  style={styles.shareClose}
                  onPress={() => setShareVisible(false)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons name="close" size={20} color={c.text} />
                </TouchableOpacity>
              </View>

              <ScrollView
                style={styles.sharePreviewScroll}
                contentContainerStyle={styles.sharePreviewContent}
                showsVerticalScrollIndicator={false}
                bounces={false}
              >
                <View style={styles.shareCardShadow}>
                  <View ref={cardRef} collapsable={false} style={styles.shareCardCapture}>
                    <ShareCard
                      width={getShareCardWidth(width)}
                      iconName={cocktail.name}
                      icon={cocktail.icon}
                      name={tc.name}
                      description={tc.description || (cocktail.is_custom ? '' : t('classicFallback'))}
                      baseSpirit={cocktail.is_alcoholic === false ? null : tc.base_spirit}
                      isAlcoholic={cocktail.is_alcoholic}
                      preparationTime={cocktail.preparation_time}
                      ingredients={shareIngredients}
                      steps={steps}
                      labels={{
                        recipeTag: t('cardRecipeTag'),
                        ingredients: t('ingredients'),
                        preparation: t('preparation'),
                        min: t('min'),
                        items: t('items'),
                        nonAlcoholic: t('nonAlcoholic'),
                        footer: t('cardFooter'),
                      }}
                    />
                  </View>
                </View>
              </ScrollView>

              <View style={[styles.shareActions, { paddingBottom: Math.max(insets.bottom, s(16)) }]}>
                <TouchableOpacity
                  style={styles.sharePrimaryBtn}
                  onPress={handleShareImage}
                  disabled={sharingImage}
                  activeOpacity={0.85}
                >
                  {sharingImage ? (
                    <ActivityIndicator size="small" color={c.white} />
                  ) : (
                    <Ionicons name="image-outline" size={18} color={c.white} />
                  )}
                  <Text style={styles.sharePrimaryBtnText} numberOfLines={1}>
                    {sharingImage ? t('preparingImage') : t('shareImage')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.shareSecondaryBtn}
                  onPress={handleShareText}
                  disabled={sharingImage}
                  activeOpacity={0.85}
                >
                  <Ionicons name="document-text-outline" size={17} color={c.text} />
                  <Text style={styles.shareSecondaryBtnText} numberOfLines={1}>
                    {t('shareText')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default DetailScreen;
