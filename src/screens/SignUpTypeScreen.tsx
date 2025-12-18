/**
 * Sign Up Screen - Type Selection
 */

import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { Button } from '../components';

interface SignUpTypeScreenProps {
  navigation: any;
}

export const SignUpTypeScreen: React.FC<SignUpTypeScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>What type of account do you want?</Text>
        </View>

        {/* Type Selection Cards */}
        <View style={styles.cardsContainer}>
          {/* Individual Card */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('SignUpForm', { planType: 'individual' })}
            activeOpacity={0.7}
          >
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.iconText}>👤</Text>
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>Individual</Text>
                <Text style={styles.cardDescription}>
                  Sign up as an individual user
                </Text>
              </View>
            </View>
            <View style={styles.cardArrow}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>

          {/* Organization Card */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('SignUpForm', { planType: 'organization' })}
            activeOpacity={0.7}
          >
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.iconText}>🏢</Text>
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>Organization</Text>
                <Text style={styles.cardDescription}>
                  Sign up as an organization or team
                </Text>
              </View>
            </View>
            <View style={styles.cardArrow}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Already have account */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  header: {
    marginBottom: spacing.xxxl,
  },
  backButton: {
    marginBottom: spacing.lg,
  },
  backButtonText: {
    ...typography.body2,
    color: colors.primary,
    fontWeight: '600',
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  subtitle: {
    ...typography.body2,
    color: colors.textSecondary,
  },
  cardsContainer: {
    gap: spacing.lg,
    marginBottom: spacing.xxxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderWidth: 2,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardTextContainer: {
    marginHorizontal: spacing.md,
    flex: 1,
  },
  iconText: {
    fontSize: 40,
  },
  cardTitle: {
    ...typography.body1,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  cardDescription: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  cardArrow: {
    marginLeft: spacing.md,
  },
  arrowText: {
    fontSize: 20,
    color: colors.primary,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },
  loginText: {
    ...typography.body2,
    color: colors.textSecondary,
  },
  loginLink: {
    ...typography.body2,
    color: colors.primary,
    fontWeight: '600',
  },
});
