import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import IngredientIcon from './IngredientIcon';
import CocktailSvgIcon from './CocktailSvgIcon';

const WATERMARK_ICON = require('../../assets/watermark-cocktail.png');
const APP_ICON = require('../../assets/icon.png');

// Fixed width so the shared image looks identical on every device.
export const SHARE_CARD_WIDTH = 340;
export const getShareCardWidth = (screenWidth) => Math.min(SHARE_CARD_WIDTH, screenWidth - 24);

// Fixed light "editorial" palette for the card, independent of the app theme.
const C = {
  cream: '#FBF8F3',
  ink: '#153B3E',
  body: '#496668',
  muted: '#8A9B9C',
  teal: '#4EAEB1',
  tealDeep: '#28898D',
  tealSoft: '#E3F3F3',
  coral: '#F0697B',
  coralSoft: '#FCE8EC',
  coralInk: '#C2475A',
  line: '#EBE0D4',
  white: '#FFFFFF',
};

const GRID_GAP = 10;
const CARD_PADDING = 20;

const ShareCard = ({
  width = SHARE_CARD_WIDTH,
  iconName,
  icon,
  name,
  description,
  baseSpirit,
  isAlcoholic,
  preparationTime,
  ingredients = [],
  steps = [],
  labels,
}) => {
  const itemWidth = (width - CARD_PADDING * 2 - GRID_GAP) / 2;

  return (
    <View style={[styles.card, { width }]}>
      <LinearGradient
        colors={['#66C8CB', '#3FB0B3', '#2A8E92']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.ringLarge} />
        <View style={styles.ringSmall} />

        <View style={styles.brandRow}>
          <View style={styles.brand}>
            <Image source={APP_ICON} style={styles.brandIcon} resizeMode="cover" />
            <Text style={styles.brandName}>MixLab</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{labels.recipeTag}</Text>
          </View>
        </View>

        <View style={styles.heroIconWrap}>
          <CocktailSvgIcon name={iconName} icon={icon} size={124} />
        </View>
      </LinearGradient>

      <View style={styles.body}>
        <Image
          source={WATERMARK_ICON}
          style={styles.watermark}
          resizeMode="contain"
          pointerEvents="none"
        />

        <Text style={styles.name}>{name}</Text>

        <View style={styles.metaRow}>
          {!!baseSpirit && (
            <View style={styles.metaPill}>
              <Ionicons name="wine" size={11} color={C.tealDeep} />
              <Text style={styles.metaText}>{baseSpirit}</Text>
            </View>
          )}
          {preparationTime > 0 && (
            <View style={styles.metaPill}>
              <Ionicons name="time-outline" size={11} color={C.tealDeep} />
              <Text style={styles.metaText}>{preparationTime}{labels.min}</Text>
            </View>
          )}
          {ingredients.length > 0 && (
            <View style={styles.metaPill}>
              <Ionicons name="list" size={11} color={C.tealDeep} />
              <Text style={styles.metaText}>{ingredients.length}{labels.items}</Text>
            </View>
          )}
          {isAlcoholic === false && (
            <View style={[styles.metaPill, styles.metaPillCoral]}>
              <Ionicons name="leaf-outline" size={11} color={C.coralInk} />
              <Text style={[styles.metaText, styles.metaTextCoral]}>{labels.nonAlcoholic}</Text>
            </View>
          )}
        </View>

        {!!description && (
          <Text style={styles.description} numberOfLines={4}>
            {description}
          </Text>
        )}

        {ingredients.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>{labels.ingredients}</Text>
              <View style={styles.sectionRule} />
            </View>
            <View style={styles.grid}>
              {ingredients.map((ing) => (
                <View key={ing.key} style={[styles.ingItem, { width: itemWidth }]}>
                  <View style={[styles.ingCard, { width: itemWidth }]}>
                    <IngredientIcon name={ing.iconName} size={32} />
                    <Text style={styles.ingName} numberOfLines={2}>
                      {ing.name}
                    </Text>
                  </View>
                  {!!ing.qty && (
                    <View style={styles.qtyPill}>
                      <Text style={styles.qtyText}>{ing.qty}</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {steps.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>{labels.preparation}</Text>
              <View style={styles.sectionRule} />
            </View>
            {steps.map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.footer}>
          <View style={styles.footerBrand}>
            <Image source={APP_ICON} style={styles.footerIcon} resizeMode="cover" />
            <Text style={styles.footerBrandText}>MixLab</Text>
          </View>
          <Text style={styles.footerText}>{labels.footer}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.cream,
    borderRadius: 26,
    overflow: 'hidden',
  },
  hero: {
    paddingTop: 16,
    paddingBottom: 32,
    overflow: 'hidden',
  },
  ringLarge: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.16)',
    right: -70,
    top: -85,
  },
  ringSmall: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.07)',
    left: -55,
    bottom: -70,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandIcon: {
    width: 26,
    height: 26,
    borderRadius: 7,
  },
  brandName: {
    color: C.white,
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 8,
    letterSpacing: 0.1,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  tagText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  heroIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
  },
  body: {
    marginTop: -20,
    backgroundColor: C.cream,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: CARD_PADDING,
    paddingTop: 20,
    paddingBottom: 16,
    overflow: 'hidden',
  },
  watermark: {
    position: 'absolute',
    top: 80,
    right: -70,
    width: 240,
    height: 240,
    opacity: 0.1,
    transform: [{ rotate: '10deg' }],
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: C.ink,
    letterSpacing: -0.4,
    lineHeight: 28,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 9,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: C.tealSoft,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  metaPillCoral: {
    backgroundColor: C.coralSoft,
  },
  metaText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: C.tealDeep,
  },
  metaTextCoral: {
    color: C.coralInk,
  },
  description: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: C.body,
    marginTop: 10,
  },
  section: {
    marginTop: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
    color: C.tealDeep,
    textTransform: 'uppercase',
  },
  sectionRule: {
    flex: 1,
    height: 1,
    backgroundColor: C.line,
    marginLeft: 9,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: GRID_GAP,
    rowGap: 12,
  },
  ingItem: {
    alignItems: 'center',
  },
  ingCard: {
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.teal,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: 6,
    paddingVertical: 6,
    shadowColor: '#0E3B3D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 2,
  },
  ingName: {
    fontSize: 10.5,
    lineHeight: 12.5,
    fontWeight: '700',
    color: C.white,
    textAlign: 'center',
    marginTop: 2,
  },
  qtyPill: {
    marginTop: 0,
    backgroundColor: C.coral,
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 2,
    shadowColor: '#5A1420',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 3,
    elevation: 3,
  },
  qtyText: {
    fontSize: 10,
    fontWeight: '700',
    color: C.white,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  stepNum: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: C.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0.5,
  },
  stepNumText: {
    fontSize: 10,
    fontWeight: '800',
    color: C.white,
  },
  stepText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 16.5,
    color: C.body,
    marginLeft: 9,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  footerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerIcon: {
    width: 17,
    height: 17,
    borderRadius: 5,
  },
  footerBrandText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: C.ink,
    marginLeft: 5,
  },
  footerText: {
    fontSize: 9,
    fontWeight: '600',
    color: C.muted,
    marginLeft: 8,
    flexShrink: 1,
    textAlign: 'right',
  },
});

export default ShareCard;
