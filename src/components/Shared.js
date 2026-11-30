
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

export function SectionTitle({ kicker, title, description }) {
  return (
    <View style={{ marginBottom: 18 }}>
      {kicker ? <Text style={styles.kicker}>{kicker.toUpperCase()}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

export function Pill({ label, selected, onPress, emoji }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: Boolean(selected) }}
      onPress={onPress}
      style={[styles.pill, selected && styles.pillSelected]}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%'
      }}>
        {emoji ? (
          <Text style={{ fontSize: 15, marginRight: 6 }}>
            {emoji}
          </Text>
        ) : null}

        <Text
          numberOfLines={2}
          style={[styles.pillText, selected && styles.pillTextSelected]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

export function PrimaryButton({ label, onPress, disabled, secondary = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondaryButton,
        disabled && styles.disabledButton,
        pressed && !disabled && { opacity: 0.88 }
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryText]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function InfoCard({ emoji, title, body, accent }) {
  return (
    <View style={[
      styles.infoCard,
      accent && {
        backgroundColor: colors.sageSoft,
        borderColor: colors.sageSoft
      }
    ]}>
      <Text style={{ fontSize: 24, marginBottom: 8 }}>{emoji}</Text>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoBody}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kicker: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '800',
    color: colors.sage,
    marginBottom: 8
  },
  title: {
    fontSize: 29,
    letterSpacing: -0.9,
    fontWeight: '800',
    color: colors.ink,
    lineHeight: 35
  },
  description: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 22,
    marginTop: 8
  },
  pill: {
  width: '48%',
  minHeight: 64,
  marginRight: '2%',
  marginBottom: 10,
  paddingHorizontal: 10,
  paddingVertical: 12,
  borderRadius: 16,
  borderWidth: 1,
  borderColor: colors.line,
  backgroundColor: colors.white,
  alignItems: 'center',
  justifyContent: 'center',
 },
  pillSelected: {
    borderColor: colors.sage,
    backgroundColor: colors.sageSoft
  },
  pillText: {
  fontSize: 12,
  lineHeight: 18,
  color: colors.ink,
  fontWeight: '600',
  textAlign: 'center',
  flexShrink: 1,
 },
  pillTextSelected: {
    color: colors.sageDark
  },
  button: {
    backgroundColor: colors.sage,
    minHeight: 53,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingHorizontal: 18
  },
  secondaryButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line
  },
  disabledButton: {
    opacity: 0.46
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.white
  },
  secondaryText: {
    color: colors.sage
  },
  infoCard: {
    padding: 17,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    flex: 1
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 5
  },
  infoBody: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.muted
  }
});
