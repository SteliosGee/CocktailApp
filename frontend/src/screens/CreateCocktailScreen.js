import React, { useMemo, useRef, useState } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity, SafeAreaView,
  StatusBar, Alert, ActivityIndicator, Dimensions, KeyboardAvoidingView, Platform, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, makeStyles } from '../context/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import { s } from '../utils/responsive';
import { formatQuantity } from '../utils/units';
import COCKTAILS from '../data/cocktails';
import { creationsService } from '../services/creationsService';
import CocktailSvgIcon, { COCKTAIL_ICONS } from '../components/CocktailSvgIcon';
import IngredientIcon from '../components/IngredientIcon';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - s(40) - s(32) - s(16)) / 3;

const SPIRIT_OPTIONS = [
  'Vodka', 'Gin', 'Rum', 'Whiskey', 'Tequila', 'Brandy',
  'Bourbon', 'Scotch', 'Cognac', 'Mezcal', 'Pisco', 'Cachaca',
];

const UNIT_OPTIONS = ['ml', 'oz', 'tsp', 'tbsp', 'dash', 'pinch', 'pc', 'leaves', 'slice', 'sprig', 'cup'];

const SUGGESTION_POOL = (() => {
  const counts = new Map();
  COCKTAILS.forEach((cocktail) => {
    (cocktail.ingredients || []).forEach((ing) => {
      if (ing?.name) counts.set(ing.name, (counts.get(ing.name) || 0) + 1);
    });
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
})();

const splitSteps = (value) => {
  const list = String(value || '')
    .split(/\n/)
    .map((line) => line.trim().replace(/^\d+[\.\)]\s*/, '').trim())
    .filter(Boolean);
  return list.length ? list : [''];
};

const sanitizeQuantity = (value) =>
  String(value || '')
    .replace(',', '.')
    .replace(/[^0-9.]/g, '')
    .replace(/(\..*)\./g, '$1');

const useStyles = makeStyles((c, g, isDark) => ({
  safeArea: { flex: 1, backgroundColor: c.backgroundGray },
  container: { flex: 1, backgroundColor: c.backgroundGray },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(20),
    paddingTop: s(14),
    paddingBottom: s(10),
  },
  backBtn: {
    width: s(42),
    height: s(42),
    borderRadius: s(21),
    backgroundColor: c.surfaceCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: c.borderLight,
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  headerTitleWrap: { flex: 1, marginLeft: s(12) },
  headerTitle: { fontSize: s(22), fontWeight: '800', color: c.text, letterSpacing: -0.5 },
  scrollContent: { paddingHorizontal: s(20), paddingTop: s(4), paddingBottom: s(24) },
  sectionCard: {
    backgroundColor: c.surfaceCard,
    borderRadius: s(18),
    padding: s(16),
    marginBottom: s(14),
    borderWidth: 1,
    borderColor: c.borderLight,
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: isDark ? 0.22 : 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: s(12), gap: s(8) },
  sectionIcon: {
    width: s(26),
    height: s(26),
    borderRadius: s(8),
    backgroundColor: c.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { fontSize: s(15), fontWeight: '700', color: c.text, letterSpacing: -0.2, flex: 1 },
  countPill: {
    minWidth: s(22),
    height: s(22),
    borderRadius: s(11),
    paddingHorizontal: s(6),
    backgroundColor: c.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countPillText: { fontSize: s(11), fontWeight: '700', color: c.primaryDark },

  // Icon picker
  previewWrap: { borderRadius: s(16), overflow: 'hidden', marginBottom: s(12) },
  previewGradient: { alignItems: 'center', justifyContent: 'center', paddingVertical: s(18) },
  previewRing: {
    position: 'absolute',
    width: s(170),
    height: s(170),
    borderRadius: s(85),
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.18)',
    right: s(-50),
    top: s(-60),
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: s(10),
  },
  iconOption: {
    width: s(60),
    height: s(60),
    borderRadius: s(16),
    backgroundColor: c.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  iconOptionActive: {
    borderColor: c.primary,
    backgroundColor: c.primaryAlpha,
  },
  iconOptionImg: { width: s(40), height: s(40) },
  iconCheck: {
    position: 'absolute',
    top: s(-5),
    right: s(-5),
    width: s(18),
    height: s(18),
    borderRadius: s(9),
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: c.surfaceCard,
  },

  // Fields
  field: { marginBottom: s(13) },
  fieldLast: { marginBottom: 0 },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: s(6) },
  label: { fontSize: s(12), fontWeight: '700', color: c.textLight, letterSpacing: 0.2 },
  required: { color: c.error, marginLeft: s(2), fontWeight: '700' },
  subLabel: { fontSize: s(11), fontWeight: '700', color: c.textMuted, marginTop: s(4), marginBottom: s(6) },
  input: {
    minHeight: s(46),
    borderRadius: s(12),
    backgroundColor: c.inputBg,
    borderWidth: 1,
    borderColor: c.inputBorder,
    paddingHorizontal: s(14),
    paddingVertical: s(10),
    fontSize: s(14.5),
    color: c.text,
  },
  inputMultiline: { minHeight: s(84), textAlignVertical: 'top' },
  compactInput: { height: s(44), minHeight: s(44), paddingVertical: s(8) },
  passwordLike: { letterSpacing: 0 },

  // Type toggle
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: c.inputBg,
    borderRadius: s(12),
    padding: s(3),
    borderWidth: 1,
    borderColor: c.inputBorder,
  },
  segmentBtn: {
    flex: 1,
    height: s(38),
    borderRadius: s(10),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: s(6),
  },
  segmentBtnActive: { backgroundColor: c.primary },
  segmentText: { fontSize: s(13), fontWeight: '600', color: c.textLight },
  segmentTextActive: { color: c.white, fontWeight: '700' },

  // Chips
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: s(8) },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(5),
    paddingHorizontal: s(12),
    paddingVertical: s(8),
    borderRadius: s(18),
    backgroundColor: c.inputBg,
    borderWidth: 1,
    borderColor: c.inputBorder,
  },
  chipActive: { backgroundColor: c.primary, borderColor: c.primary },
  chipText: { fontSize: s(12.5), fontWeight: '600', color: c.textLight },
  chipTextActive: { color: c.white, fontWeight: '700' },

  // Prep time
  prepRow: { flexDirection: 'row', alignItems: 'center', gap: s(8) },
  prepInput: { flex: 1 },
  prepSuffix: { fontSize: s(13), color: c.textMuted, fontWeight: '600', marginRight: s(4) },

  // Ingredient grid preview
  ingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: s(8),
    rowGap: s(14),
    marginBottom: s(14),
  },
  ingItem: { width: ITEM_WIDTH, alignItems: 'center' },
  ingCard: {
    width: ITEM_WIDTH,
    height: s(78),
    borderRadius: s(12),
    backgroundColor: c.primary,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(4),
    paddingVertical: s(6),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 3,
  },
  ingName: {
    fontSize: s(10.5),
    fontWeight: '700',
    color: c.white,
    textAlign: 'center',
    marginTop: s(2),
  },
  ingQtyBadge: {
    marginTop: 0,
    backgroundColor: c.qtyBadge,
    borderRadius: s(5),
    paddingHorizontal: s(8),
    paddingVertical: s(2),
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 3,
    elevation: 3,
  },
  ingQtyText: { fontSize: s(9.5), fontWeight: '700', color: c.white },
  ingRemove: {
    position: 'absolute',
    top: s(-6),
    right: s(-6),
    width: s(22),
    height: s(22),
    borderRadius: s(11),
    backgroundColor: c.surfaceCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: c.border,
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 4,
    zIndex: 2,
  },
  emptyBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: c.border,
    borderRadius: s(12),
    paddingVertical: s(14),
    paddingHorizontal: s(14),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(14),
  },
  emptyBoxText: { fontSize: s(12), color: c.textMuted, textAlign: 'center', lineHeight: 17 },

  // Add ingredient form
  addIngRow: { flexDirection: 'row', alignItems: 'center', gap: s(8), marginBottom: s(8) },
  addIngPreview: {
    width: s(42),
    height: s(42),
    borderRadius: s(12),
    backgroundColor: c.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIngInput: { flex: 1 },
  addIngRow2: { flexDirection: 'row', alignItems: 'center', gap: s(8), marginBottom: s(8) },
  qtyInput: { width: s(84) },
  unitScroll: { flex: 1 },
  unitChips: { gap: s(6), paddingRight: s(4), alignItems: 'center' },
  unitChip: {
    paddingHorizontal: s(11),
    height: s(38),
    borderRadius: s(10),
    backgroundColor: c.inputBg,
    borderWidth: 1,
    borderColor: c.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitChipActive: { backgroundColor: c.primary, borderColor: c.primary },
  unitChipText: { fontSize: s(12), fontWeight: '600', color: c.textLight },
  unitChipTextActive: { color: c.white, fontWeight: '700' },
  suggestScroll: { marginBottom: s(4) },
  suggestContent: { gap: s(8), paddingRight: s(4), paddingBottom: s(4) },
  suggestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(6),
    paddingLeft: s(4),
    paddingRight: s(11),
    paddingVertical: s(4),
    borderRadius: s(20),
    backgroundColor: c.inputBg,
    borderWidth: 1,
    borderColor: c.inputBorder,
  },
  suggestText: { fontSize: s(12), fontWeight: '600', color: c.text },
  ingError: { fontSize: s(12), color: c.error, marginBottom: s(8), fontWeight: '500' },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(6),
    height: s(44),
    borderRadius: s(12),
    borderWidth: 1.5,
    borderColor: c.primary,
    backgroundColor: c.primaryAlpha,
    marginTop: s(6),
  },
  outlineBtnText: { fontSize: s(13.5), fontWeight: '700', color: c.primaryDark },

  // Steps
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: s(10), marginBottom: s(10) },
  stepNum: {
    width: s(28),
    height: s(28),
    borderRadius: s(14),
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: s(8),
  },
  stepNumText: { fontSize: s(12), fontWeight: '700', color: c.white },
  stepInput: { flex: 1, minHeight: s(46), paddingTop: s(10), paddingBottom: s(10) },
  stepRemove: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: s(6),
    backgroundColor: c.errorLight,
  },

  // Save bar
  saveBar: {
    paddingHorizontal: s(20),
    paddingTop: s(12),
    backgroundColor: c.backgroundGray,
    borderTopWidth: 1,
    borderTopColor: c.borderLight,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(8),
    height: s(52),
    borderRadius: s(16),
    backgroundColor: c.primary,
    shadowColor: c.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  saveBtnText: { color: c.white, fontSize: s(16), fontWeight: '700' },
}));

const CreateCocktailScreen = ({ navigation, route }) => {
  const editing = route.params?.creation || null;
  const { colors: c, gradients: g } = useTheme();
  const { t } = useLanguage();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const keyCounter = useRef(0);
  const nextKey = () => {
    keyCounter.current += 1;
    return `k-${Date.now()}-${keyCounter.current}`;
  };

  const initialSpirit = editing?.base_spirit && String(editing.base_spirit).toLowerCase() !== 'none'
    ? editing.base_spirit
    : '';
  const initialIsOther = !!initialSpirit && !SPIRIT_OPTIONS.includes(initialSpirit);

  const [name, setName] = useState(editing?.name || '');
  const [description, setDescription] = useState(editing?.description || '');
  const [icon, setIcon] = useState(editing?.icon || 'cocktail');
  const [isAlcoholic, setIsAlcoholic] = useState(editing ? editing.is_alcoholic !== false : true);
  const [spiritChoice, setSpiritChoice] = useState(initialIsOther ? 'Other' : initialSpirit);
  const [customSpirit, setCustomSpirit] = useState(initialIsOther ? initialSpirit : '');
  const [prepTime, setPrepTime] = useState(
    editing?.preparation_time != null && editing.preparation_time !== ''
      ? String(editing.preparation_time)
      : '5'
  );
  const [ingredients, setIngredients] = useState(() =>
    (editing?.ingredients || []).map((ing, index) => ({
      key: `initial-${index}`,
      name: ing.name || '',
      quantity: ing.quantity != null ? String(ing.quantity) : '',
      unit: ing.unit || 'ml',
    }))
  );
  const [steps, setSteps] = useState(() => splitSteps(editing?.steps));
  const [ingName, setIngName] = useState('');
  const [ingQty, setIngQty] = useState('');
  const [ingUnit, setIngUnit] = useState('ml');
  const [ingError, setIngError] = useState(null);
  const [saving, setSaving] = useState(false);

  const suggestions = useMemo(() => {
    const q = ingName.trim().toLowerCase();
    if (!q) return SUGGESTION_POOL.slice(0, 10);
    return SUGGESTION_POOL.filter((item) => item.toLowerCase().includes(q)).slice(0, 12);
  }, [ingName]);

  const handleAddIngredient = () => {
    const cleanName = ingName.trim();
    const cleanQty = ingQty.trim();
    const parsedQty = Number(cleanQty);
    if (!cleanName || !cleanQty || !Number.isFinite(parsedQty) || parsedQty <= 0) {
      setIngError(t('ingredientError'));
      return;
    }
    setIngredients((prev) => [
      ...prev,
      { key: nextKey(), name: cleanName, quantity: cleanQty, unit: ingUnit },
    ]);
    setIngName('');
    setIngQty('');
    setIngError(null);
  };

  const removeIngredient = (key) => {
    setIngredients((prev) => prev.filter((item) => item.key !== key));
  };

  const updateStep = (index, value) => {
    setSteps((prev) => prev.map((step, i) => (i === index ? value : step)));
  };

  const addStep = () => setSteps((prev) => [...prev, '']);

  const removeStep = (index) => {
    setSteps((prev) => (prev.length === 1 ? [''] : prev.filter((_, i) => i !== index)));
  };

  const handleSave = async () => {
    if (saving) return;
    const cleanName = name.trim();
    const cleanSteps = steps.map((step) => step.trim()).filter(Boolean);
    const resolvedSpirit = isAlcoholic
      ? (spiritChoice === 'Other' ? customSpirit.trim() : spiritChoice)
      : 'None';

    let missingKey = null;
    if (!cleanName) missingKey = 'missingName';
    else if (isAlcoholic && !resolvedSpirit) missingKey = 'missingSpirit';
    else if (ingredients.length === 0) missingKey = 'missingIngredients';
    else if (cleanSteps.length === 0) missingKey = 'missingSteps';

    if (missingKey) {
      Alert.alert(t('missingFieldsTitle'), t(missingKey));
      return;
    }

    setSaving(true);
    try {
      await creationsService.save({
        ...(editing ? { id: editing.id, created_at: editing.created_at } : {}),
        name: cleanName,
        description: description.trim(),
        base_spirit: resolvedSpirit,
        preparation_time: Math.max(0, parseInt(prepTime, 10) || 0),
        is_alcoholic: isAlcoholic,
        icon,
        ingredients: ingredients.map(({ name: ingredientName, quantity, unit }) => ({
          name: ingredientName,
          quantity,
          unit,
        })),
        steps: cleanSteps.map((step, index) => `${index + 1}. ${step}`).join('\n'),
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert(t('error'), t('saveCreationFailed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            accessibilityLabel={t('goBack')}
          >
            <Ionicons name="chevron-back" size={22} color={c.text} />
          </TouchableOpacity>
          <View style={styles.headerTitleWrap}>
            <Text style={styles.headerTitle}>
              {editing ? t('editCocktail') : t('createCocktail')}
            </Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Icon */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIcon}>
                <Ionicons name="image-outline" size={15} color={c.primaryDark} />
              </View>
              <Text style={styles.sectionTitle}>{t('cocktailIcon')}</Text>
            </View>

            <View style={styles.previewWrap}>
              <LinearGradient
                colors={g.hero}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.previewGradient}
              >
                <View style={styles.previewRing} />
                <CocktailSvgIcon name={name} icon={icon} size={s(112)} />
              </LinearGradient>
            </View>

            <View style={styles.iconGrid}>
              {COCKTAIL_ICONS.map((item) => {
                const active = icon === item.key;
                return (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.iconOption, active && styles.iconOptionActive]}
                    onPress={() => setIcon(item.key)}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                  >
                    <Image source={item.source} style={styles.iconOptionImg} resizeMode="contain" />
                    {active && (
                      <View style={styles.iconCheck}>
                        <Ionicons name="checkmark" size={11} color={c.white} />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Basics */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIcon}>
                <Ionicons name="create-outline" size={15} color={c.primaryDark} />
              </View>
              <Text style={styles.sectionTitle}>{t('basics')}</Text>
            </View>

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>{t('name')}</Text>
                <Text style={styles.required}>*</Text>
              </View>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder={t('namePlaceholder')}
                placeholderTextColor={c.textMuted}
                selectionColor={c.primary}
                maxLength={60}
              />
            </View>

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>{t('description')}</Text>
              </View>
              <TextInput
                style={[styles.input, styles.inputMultiline]}
                value={description}
                onChangeText={setDescription}
                placeholder={t('descriptionPlaceholder')}
                placeholderTextColor={c.textMuted}
                selectionColor={c.primary}
                multiline
                numberOfLines={4}
                maxLength={400}
              />
            </View>

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>{t('cocktailType')}</Text>
              </View>
              <View style={styles.segmentRow}>
                <TouchableOpacity
                  style={[styles.segmentBtn, isAlcoholic && styles.segmentBtnActive]}
                  onPress={() => setIsAlcoholic(true)}
                  activeOpacity={0.85}
                >
                  <Ionicons
                    name="wine-outline"
                    size={15}
                    color={isAlcoholic ? c.white : c.textLight}
                  />
                  <Text style={[styles.segmentText, isAlcoholic && styles.segmentTextActive]}>
                    {t('alcoholic')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.segmentBtn, !isAlcoholic && styles.segmentBtnActive]}
                  onPress={() => setIsAlcoholic(false)}
                  activeOpacity={0.85}
                >
                  <Ionicons
                    name="leaf-outline"
                    size={15}
                    color={!isAlcoholic ? c.white : c.textLight}
                  />
                  <Text style={[styles.segmentText, !isAlcoholic && styles.segmentTextActive]}>
                    {t('nonAlcoholic')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {isAlcoholic && (
              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Text style={styles.label}>{t('baseSpiritLabel')}</Text>
                  <Text style={styles.required}>*</Text>
                </View>
                <View style={styles.chipRow}>
                  {[...SPIRIT_OPTIONS, 'Other'].map((spirit) => {
                    const active = spiritChoice === spirit;
                    return (
                      <TouchableOpacity
                        key={spirit}
                        style={[styles.chip, active && styles.chipActive]}
                        onPress={() => setSpiritChoice(spirit)}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.chipText, active && styles.chipTextActive]}>
                          {spirit === 'Other' ? t('other') : spirit}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {spiritChoice === 'Other' && (
                  <TextInput
                    style={[styles.input, { marginTop: s(8) }]}
                    value={customSpirit}
                    onChangeText={setCustomSpirit}
                    placeholder={t('customSpiritPlaceholder')}
                    placeholderTextColor={c.textMuted}
                    selectionColor={c.primary}
                    maxLength={30}
                  />
                )}
              </View>
            )}

            <View style={[styles.field, styles.fieldLast]}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>{t('prepTime')}</Text>
              </View>
              <View style={styles.prepRow}>
                <TextInput
                  style={[styles.input, styles.compactInput, styles.prepInput]}
                  value={prepTime}
                  onChangeText={(value) => setPrepTime(value.replace(/[^0-9]/g, '').slice(0, 3))}
                  placeholder="5"
                  placeholderTextColor={c.textMuted}
                  selectionColor={c.primary}
                  keyboardType="number-pad"
                  maxLength={3}
                />
                <Text style={styles.prepSuffix}>{t('min').trim()}</Text>
              </View>
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIcon}>
                <Ionicons name="flask" size={14} color={c.primaryDark} />
              </View>
              <Text style={styles.sectionTitle}>{t('ingredients')}</Text>
              {ingredients.length > 0 && (
                <View style={styles.countPill}>
                  <Text style={styles.countPillText}>{ingredients.length}</Text>
                </View>
              )}
            </View>

            {ingredients.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyBoxText}>{t('noIngredientsYet')}</Text>
              </View>
            ) : (
              <View style={styles.ingGrid}>
                {ingredients.map((ing) => (
                  <View key={ing.key} style={styles.ingItem}>
                    <View style={styles.ingCard}>
                      <IngredientIcon name={ing.name} size={s(34)} />
                      <Text style={styles.ingName} numberOfLines={2}>{ing.name}</Text>
                    </View>
                    <View style={styles.ingQtyBadge}>
                      <Text style={styles.ingQtyText}>
                        {formatQuantity(ing.quantity, ing.unit)}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={styles.ingRemove}
                      onPress={() => removeIngredient(ing.key)}
                      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                      accessibilityLabel={t('removeIngredient')}
                    >
                      <Ionicons name="close" size={13} color={c.textLight} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.addIngRow}>
              <View style={styles.addIngPreview}>
                <IngredientIcon name={ingName.trim() || 'ingredient'} size={s(32)} />
              </View>
              <TextInput
                style={[styles.input, styles.compactInput, styles.addIngInput]}
                value={ingName}
                onChangeText={(value) => {
                  setIngName(value);
                  if (ingError) setIngError(null);
                }}
                placeholder={t('ingredientNamePlaceholder')}
                placeholderTextColor={c.textMuted}
                selectionColor={c.primary}
                autoCapitalize="words"
                maxLength={40}
              />
            </View>

            <View style={styles.addIngRow2}>
              <TextInput
                style={[styles.input, styles.compactInput, styles.qtyInput]}
                value={ingQty}
                onChangeText={(value) => {
                  setIngQty(sanitizeQuantity(value));
                  if (ingError) setIngError(null);
                }}
                placeholder={t('quantityPlaceholder')}
                placeholderTextColor={c.textMuted}
                selectionColor={c.primary}
                keyboardType="decimal-pad"
                maxLength={6}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.unitScroll}
                contentContainerStyle={styles.unitChips}
                keyboardShouldPersistTaps="handled"
              >
                {UNIT_OPTIONS.map((unit) => {
                  const active = ingUnit === unit;
                  return (
                    <TouchableOpacity
                      key={unit}
                      style={[styles.unitChip, active && styles.unitChipActive]}
                      onPress={() => setIngUnit(unit)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.unitChipText, active && styles.unitChipTextActive]}>
                        {unit}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {suggestions.length > 0 && (
              <>
                <Text style={styles.subLabel}>{t('suggestions')}</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.suggestScroll}
                  contentContainerStyle={styles.suggestContent}
                  keyboardShouldPersistTaps="handled"
                >
                  {suggestions.map((suggestion) => (
                    <TouchableOpacity
                      key={suggestion}
                      style={styles.suggestChip}
                      onPress={() => {
                        setIngName(suggestion);
                        if (ingError) setIngError(null);
                      }}
                      activeOpacity={0.8}
                    >
                      <IngredientIcon name={suggestion} size={s(24)} />
                      <Text style={styles.suggestText}>{suggestion}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </>
            )}

            {!!ingError && <Text style={styles.ingError}>{ingError}</Text>}

            <TouchableOpacity style={styles.outlineBtn} onPress={handleAddIngredient} activeOpacity={0.85}>
              <Ionicons name="add" size={18} color={c.primaryDark} />
              <Text style={styles.outlineBtnText}>{t('addIngredient')}</Text>
            </TouchableOpacity>
          </View>

          {/* Preparation */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIcon}>
                <Ionicons name="list" size={15} color={c.primaryDark} />
              </View>
              <Text style={styles.sectionTitle}>{t('preparation')}</Text>
            </View>

            {steps.map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{index + 1}</Text>
                </View>
                <TextInput
                  style={[styles.input, styles.stepInput]}
                  value={step}
                  onChangeText={(value) => updateStep(index, value)}
                  placeholder={t('stepPlaceholder')}
                  placeholderTextColor={c.textMuted}
                  selectionColor={c.primary}
                  multiline
                  maxLength={220}
                />
                {steps.length > 1 && (
                  <TouchableOpacity
                    style={styles.stepRemove}
                    onPress={() => removeStep(index)}
                    hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
                    accessibilityLabel={t('removeStep')}
                  >
                    <Ionicons name="close" size={16} color={c.error} />
                  </TouchableOpacity>
                )}
              </View>
            ))}

            <TouchableOpacity style={styles.outlineBtn} onPress={addStep} activeOpacity={0.85}>
              <Ionicons name="add" size={18} color={c.primaryDark} />
              <Text style={styles.outlineBtnText}>{t('addStep')}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={[styles.saveBar, { paddingBottom: Math.max(insets.bottom, s(14)) }]}>
          <TouchableOpacity
            style={[styles.saveBtn, saving && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
          >
            {saving ? (
              <ActivityIndicator size="small" color={c.white} />
            ) : (
              <Ionicons name="checkmark-circle" size={20} color={c.white} />
            )}
            <Text style={styles.saveBtnText}>
              {editing ? t('saveChanges') : t('saveCocktail')}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateCocktailScreen;
