import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, StatusBar, ActivityIndicator,
  ScrollView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AppContext';
import { useTheme, makeStyles } from '../context/ThemeContext';
import OptionSheet from '../components/OptionSheet';
import CocktailSvgIcon from '../components/CocktailSvgIcon';
import { s } from '../utils/responsive';
import { useLanguage } from '../i18n/LanguageContext';
import { creationsService } from '../services/creationsService';
import { dataService } from '../services/dataService';

const useStyles = makeStyles((c, g, isDark) => ({
  safeArea: { flex: 1, backgroundColor: c.backgroundGray },
  container: { flex: 1, backgroundColor: c.backgroundGray },
  headerSection: {
    paddingHorizontal: s(20),
    paddingTop: s(16),
    paddingBottom: s(8),
  },
  title: { fontSize: s(28), fontWeight: '800', color: c.text },
  settingsGroup: { marginTop: s(16), paddingHorizontal: s(20) },
  groupLabel: {
    fontSize: s(12), fontWeight: '700', color: c.textMuted,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: s(8), marginLeft: s(4),
  },
  settingsCard: {
    backgroundColor: c.surfaceCard, borderRadius: s(16),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: c.borderLight,
    shadowColor: c.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: isDark ? 0.22 : 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: s(14), paddingHorizontal: s(16),
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: s(12) },
  settingIcon: {
    width: s(36), height: s(36), borderRadius: s(10),
    alignItems: 'center', justifyContent: 'center',
  },
  settingLabel: { fontSize: s(15), fontWeight: '600', color: c.text },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: s(4) },
  settingValue: { fontSize: s(13), color: c.textMuted, marginRight: s(2) },
  itemDivider: { height: 1, backgroundColor: c.separator, marginHorizontal: s(16) },

  // Your creations
  creationsGroup: { marginTop: s(16), paddingHorizontal: s(20), marginBottom: s(28) },
  creationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: s(10),
    paddingLeft: s(4),
  },
  creationsLabel: {
    fontSize: s(12),
    fontWeight: '700',
    color: c.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    backgroundColor: c.primary,
    paddingHorizontal: s(12),
    height: s(32),
    borderRadius: s(16),
    shadowColor: c.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 2,
  },
  createBtnText: { color: c.white, fontSize: s(12), fontWeight: '700' },
  emptyCreations: {
    alignItems: 'center',
    paddingVertical: s(22),
    paddingHorizontal: s(20),
  },
  emptyCreationsIcon: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    backgroundColor: c.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(10),
  },
  emptyCreationsTitle: { fontSize: s(14), fontWeight: '700', color: c.text, marginBottom: s(4) },
  emptyCreationsText: { fontSize: s(12), color: c.textMuted, textAlign: 'center', lineHeight: 17 },
  creationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: s(12),
    paddingRight: s(6),
    paddingVertical: s(10),
  },
  creationMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: s(12) },
  creationIconWrap: {
    width: s(44),
    height: s(44),
    borderRadius: s(14),
    backgroundColor: c.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  creationText: { flex: 1 },
  creationName: { fontSize: s(15), fontWeight: '700', color: c.text, letterSpacing: -0.2 },
  creationMeta: { fontSize: s(12), color: c.textMuted, marginTop: s(2) },
  creationAction: {
    width: s(34),
    height: s(34),
    borderRadius: s(17),
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

const ProfileScreen = ({ navigation }) => {
  const { colors: c, gradients: g, isDark, themeName, setTheme } = useTheme();
  const { units, setUnits } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const styles = useStyles();
  const [saving, setSaving] = useState(false);

  const [selectedTheme, setSelectedTheme] = useState(
    themeName ? themeName.charAt(0).toUpperCase() + themeName.slice(1) : 'Light'
  );
  const [selectedUnits, setSelectedUnits] = useState(units || 'milliliters');
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const [themeSheetVisible, setThemeSheetVisible] = useState(false);
  const [unitsSheetVisible, setUnitsSheetVisible] = useState(false);
  const [languageSheetVisible, setLanguageSheetVisible] = useState(false);

  const [creations, setCreations] = useState([]);
  const [creationsLoading, setCreationsLoading] = useState(true);

  useEffect(() => {
    const langMap = { en: 'English', el: 'Ελληνικά' };
    setSelectedLanguage(langMap[language] || language);
  }, [language]);

  useEffect(() => {
    let active = true;
    const loadCreations = async () => {
      try {
        const list = await creationsService.getAll();
        if (active) setCreations(list);
      } catch {
        if (active) setCreations([]);
      } finally {
        if (active) setCreationsLoading(false);
      }
    };
    loadCreations();
    const unsubscribe = navigation.addListener('focus', loadCreations);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [navigation]);

  const handleThemeSelect = (key) => {
    setSelectedTheme(key);
    setTheme(key.toLowerCase());
  };

  const handleUnitsSelect = (key) => {
    setSelectedUnits(key);
    setUnits(key);
  };

  const handleLanguageSelect = (key) => {
    setSelectedLanguage(key);
    const langMap = { English: 'en', 'Ελληνικά': 'el' };
    const code = langMap[key] || key;
    setLanguage(code);
  };

  const confirmDeleteCreation = (creation) => {
    Alert.alert(t('deleteCreationTitle'), t('deleteCreationConfirm'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('delete'),
        style: 'destructive',
        onPress: async () => {
          try {
            await creationsService.remove(creation.id);
            await dataService.removeFavoritesForCocktail(creation.id);
            setCreations((prev) => prev.filter((item) => String(item.id) !== String(creation.id)));
          } catch (error) {
            Alert.alert(t('error'), t('deleteCreationFailed'));
          }
        },
      },
    ]);
  };

  const getCreationMeta = (creation) => {
    const parts = [];
    if (creation.is_alcoholic === false) {
      parts.push(t('nonAlcoholic'));
    } else if (creation.base_spirit && String(creation.base_spirit).toLowerCase() !== 'none') {
      parts.push(creation.base_spirit);
    }
    if (creation.preparation_time > 0) {
      parts.push(`${creation.preparation_time}${t('min')}`);
    }
    if (creation.ingredients?.length) {
      parts.push(`${creation.ingredients.length}${t('items')}`);
    }
    return parts.join(' · ');
  };

  const themeOptions = [
    { key: 'Light', label: t('light'), icon: 'sunny', iconBg: '#FEF5E7', iconColor: '#F39C12' },
    { key: 'Dark', label: t('dark'), icon: 'moon', iconBg: '#1A2E3E', iconColor: '#5DADE2' },
    { key: 'System', label: t('system'), icon: 'phone-portrait', iconBg: '#E8F8F5', iconColor: '#27AE60' },
  ];

  const unitsOptions = [
    { key: 'milliliters', label: t('milliliters'), icon: 'flask', iconBg: '#EBF5FB', iconColor: '#3498DB' },
    { key: 'ounces', label: t('ounces'), icon: 'wine', iconBg: '#FEF5E7', iconColor: '#F39C12' },
  ];

  const languageOptions = [
    { key: 'English', label: 'English', icon: 'globe', iconBg: '#EBF5FB', iconColor: '#3498DB' },
    { key: 'Ελληνικά', label: 'Ελληνικά', icon: 'globe', iconBg: '#E8F8F5', iconColor: '#27AE60' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden />
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: s(16) }}>
          <View style={styles.headerSection}>
            <Text style={styles.title}>{t('profile')}</Text>
          </View>

          <View style={styles.settingsGroup}>
            <Text style={styles.groupLabel}>{t('preferences')}</Text>
            <View style={styles.settingsCard}>
              <TouchableOpacity style={styles.settingItem} onPress={() => setThemeSheetVisible(true)} disabled={saving}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: isDark ? '#1A2E3E' : '#EBF5FB' }]}>
                    <Ionicons name="color-palette" size={18} color={isDark ? '#5DADE2' : '#3498DB'} />
                  </View>
                  <Text style={styles.settingLabel}>{t('theme')}</Text>
                </View>
                <View style={styles.settingRight}>
                  <Text style={styles.settingValue}>{selectedTheme}</Text>
                  <Ionicons name="chevron-forward" size={16} color={c.textMuted} />
                </View>
              </TouchableOpacity>

              <View style={styles.itemDivider} />

              <TouchableOpacity style={styles.settingItem} onPress={() => setUnitsSheetVisible(true)} disabled={saving}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: isDark ? '#2E2518' : '#FEF5E7' }]}>
                    <Ionicons name="resize" size={18} color={isDark ? '#F5B041' : '#F39C12'} />
                  </View>
                  <Text style={styles.settingLabel}>{t('units')}</Text>
                </View>
                <View style={styles.settingRight}>
                  <Text style={styles.settingValue}>{selectedUnits}</Text>
                  <Ionicons name="chevron-forward" size={16} color={c.textMuted} />
                </View>
              </TouchableOpacity>

              <View style={styles.itemDivider} />

              <TouchableOpacity style={styles.settingItem} onPress={() => setLanguageSheetVisible(true)} disabled={saving}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: isDark ? '#1A2E22' : '#E8F8F5' }]}>
                    <Ionicons name="globe" size={18} color={isDark ? '#58D68D' : '#27AE60'} />
                  </View>
                  <Text style={styles.settingLabel}>{t('language')}</Text>
                </View>
                <View style={styles.settingRight}>
                  <Text style={styles.settingValue}>{selectedLanguage}</Text>
                  <Ionicons name="chevron-forward" size={16} color={c.textMuted} />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.creationsGroup}>
            <View style={styles.creationsHeader}>
              <Text style={styles.creationsLabel}>{t('yourCreations')}</Text>
              <TouchableOpacity
                style={styles.createBtn}
                onPress={() => navigation.navigate('CreateCocktail')}
                activeOpacity={0.85}
              >
                <Ionicons name="add" size={16} color={c.white} />
                <Text style={styles.createBtnText}>{t('createCocktail')}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.settingsCard}>
              {creationsLoading ? (
                <View style={styles.emptyCreations}>
                  <ActivityIndicator size="small" color={c.primary} />
                </View>
              ) : creations.length === 0 ? (
                <View style={styles.emptyCreations}>
                  <View style={styles.emptyCreationsIcon}>
                    <Ionicons name="flask-outline" size={22} color={c.primary} />
                  </View>
                  <Text style={styles.emptyCreationsTitle}>{t('noCreationsYet')}</Text>
                  <Text style={styles.emptyCreationsText}>{t('noCreationsHint')}</Text>
                </View>
              ) : (
                creations.map((creation, index) => (
                  <React.Fragment key={String(creation.id)}>
                    {index > 0 && <View style={styles.itemDivider} />}
                    <View style={styles.creationRow}>
                      <TouchableOpacity
                        style={styles.creationMain}
                        onPress={() => navigation.navigate('Detail', { cocktailId: creation.id })}
                        activeOpacity={0.7}
                      >
                        <View style={styles.creationIconWrap}>
                          <CocktailSvgIcon name={creation.name} icon={creation.icon} size={s(34)} />
                        </View>
                        <View style={styles.creationText}>
                          <Text style={styles.creationName} numberOfLines={1}>{creation.name}</Text>
                          {!!getCreationMeta(creation) && (
                            <Text style={styles.creationMeta} numberOfLines={1}>
                              {getCreationMeta(creation)}
                            </Text>
                          )}
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.creationAction}
                        onPress={() => navigation.navigate('CreateCocktail', { creation })}
                        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
                        accessibilityLabel={t('edit')}
                      >
                        <Ionicons name="create-outline" size={19} color={c.primaryDark} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.creationAction}
                        onPress={() => confirmDeleteCreation(creation)}
                        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
                        accessibilityLabel={t('delete')}
                      >
                        <Ionicons name="trash-outline" size={18} color={c.error} />
                      </TouchableOpacity>
                    </View>
                  </React.Fragment>
                ))
              )}
            </View>
          </View>
        </ScrollView>
      </View>

      <OptionSheet
        visible={themeSheetVisible}
        onClose={() => setThemeSheetVisible(false)}
        title={t('theme')}
        options={themeOptions}
        selectedKey={selectedTheme}
        onSelect={handleThemeSelect}
      />

      <OptionSheet
        visible={unitsSheetVisible}
        onClose={() => setUnitsSheetVisible(false)}
        title={t('units')}
        options={unitsOptions}
        selectedKey={selectedUnits}
        onSelect={handleUnitsSelect}
      />

      <OptionSheet
        visible={languageSheetVisible}
        onClose={() => setLanguageSheetVisible(false)}
        title={t('language')}
        options={languageOptions}
        selectedKey={selectedLanguage}
        onSelect={handleLanguageSelect}
      />
    </SafeAreaView>
  );
};

export default ProfileScreen;
