/**
 * Sign Up Form Screen
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { TextInputField, Button } from '../components';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { validation, getPasswordStrengthColor } from '../utils/validation';

interface SignUpFormScreenProps {
  navigation: any;
  route: {
    params: {
      planType: 'individual' | 'organization';
    };
  };
}

export const SignUpFormScreen: React.FC<SignUpFormScreenProps> = ({
  navigation,
  route,
}) => {
  const { planType } = route.params;
  const { signup, isLoading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    phoneCountry: 'US',
    organizationName: '',
    organizationAddress: '',
    organizationCity: '',
    organizationState: '',
    organizationZip: '',
  });

  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
    password: false,
    confirmPassword: false,
    phone: false,
    phoneCountry: false,
    organizationName: false,
    organizationAddress: false,
    organizationCity: false,
    organizationState: false,
    organizationZip: false,
  });

  const [validationErrors, setValidationErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    phoneCountry: '',
    organizationName: '',
    organizationAddress: '',
    organizationCity: '',
    organizationState: '',
    organizationZip: '',
  });

  const [passwordStrength, setPasswordStrength] = useState({ score: 0, message: '' });

  const handlePasswordChange = (password: string) => {
    setFormData({ ...formData, password });
    const strength = validation.isValidPasswordStrength(password);
    setPasswordStrength(strength);
  };

  const validateFields = () => {
    const errors: any = {};

    if (!validation.isValidName(formData.firstName)) {
      errors.firstName = 'First name must be 2-50 characters';
    }

    if (!validation.isValidName(formData.lastName)) {
      errors.lastName = 'Last name must be 2-50 characters';
    }

    if (!validation.isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!validation.isValidPhoneNumber(formData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (!validation.isValidPassword(formData.password)) {
      errors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (planType === 'organization') {
      if (!validation.isValidOrgName(formData.organizationName)) {
        errors.organizationName = 'Organization name must be 2-100 characters';
      }
      // Organization details are optional but if provided, validate them
      if (formData.organizationCity && formData.organizationCity.length < 2) {
        errors.organizationCity = 'City must be at least 2 characters';
      }
      if (formData.organizationState && formData.organizationState.length < 2) {
        errors.organizationState = 'State must be at least 2 characters';
      }
      if (formData.organizationZip && !/^\d{5,6}$/.test(formData.organizationZip)) {
        errors.organizationZip = 'Please enter a valid ZIP code';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateFields()) {
      return;
    }

    try {
      clearError();
      const organizationDetails = planType === 'organization' ? {
        address: formData.organizationAddress || undefined,
        city: formData.organizationCity || undefined,
        state: formData.organizationState || undefined,
        zip: formData.organizationZip || undefined,
      } : undefined;

      await signup(
        formData.email,
        formData.password,
        formData.firstName,
        formData.lastName,
        formData.phone,
        formData.phoneCountry,
        planType,
        planType === 'organization' ? formData.organizationName : undefined,
        organizationDetails,
        undefined // inviteToken
      );
    } catch (err: any) {
      Alert.alert('Sign Up Failed', err.message || 'Please try again');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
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
            <Text style={styles.subtitle}>
              {planType === 'individual' ? 'Sign up as an individual' : 'Sign up as an organization'}
            </Text>
          </View>

          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Form */}
          <View style={styles.form}>
            {/* Name Fields */}
            <View style={styles.nameRow}>
              <View style={styles.nameField}>
                <TextInputField
                  label="First Name"
                  placeholder="John"
                  value={formData.firstName}
                  onChangeText={(text) => setFormData({ ...formData, firstName: text })}
                  error={validationErrors.firstName}
                  touched={touched.firstName}
                  containerStyle={styles.noMargin}
                />
              </View>
              <View style={styles.nameField}>
                <TextInputField
                  label="Last Name"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChangeText={(text) => setFormData({ ...formData, lastName: text })}
                  error={validationErrors.lastName}
                  touched={touched.lastName}
                  containerStyle={styles.noMargin}
                />
              </View>
            </View>

            {/* Organization Name (if organization) */}
            {planType === 'organization' && (
              <>
                <TextInputField
                  label="Organization Name"
                  placeholder="Your Company"
                  value={formData.organizationName}
                  onChangeText={(text) => setFormData({ ...formData, organizationName: text })}
                  error={validationErrors.organizationName}
                  touched={touched.organizationName}
                />

                <Text style={styles.orgDetailsLabel}>Organization Details (Optional)</Text>
                
                <TextInputField
                  label="Address"
                  placeholder="Street address"
                  value={formData.organizationAddress}
                  onChangeText={(text) => setFormData({ ...formData, organizationAddress: text })}
                  error={validationErrors.organizationAddress}
                  touched={touched.organizationAddress}
                />

                <View style={styles.orgDetailsRow}>
                  <View style={styles.orgDetailsField}>
                    <TextInputField
                      label="City"
                      placeholder="City"
                      value={formData.organizationCity}
                      onChangeText={(text) => setFormData({ ...formData, organizationCity: text })}
                      error={validationErrors.organizationCity}
                      touched={touched.organizationCity}
                      containerStyle={styles.noMargin}
                    />
                  </View>
                  <View style={styles.orgDetailsField}>
                    <TextInputField
                      label="State"
                      placeholder="State"
                      value={formData.organizationState}
                      onChangeText={(text) => setFormData({ ...formData, organizationState: text })}
                      error={validationErrors.organizationState}
                      touched={touched.organizationState}
                      containerStyle={styles.noMargin}
                    />
                  </View>
                </View>

                <TextInputField
                  label="ZIP Code"
                  placeholder="12345"
                  value={formData.organizationZip}
                  onChangeText={(text) => setFormData({ ...formData, organizationZip: text })}
                  keyboardType="numeric"
                  error={validationErrors.organizationZip}
                  touched={touched.organizationZip}
                />
              </>
            )}

            {/* Email */}
            <TextInputField
              label="Email Address"
              placeholder="your@email.com"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
              error={validationErrors.email}
              touched={touched.email}
            />

            {/* Phone Fields */}
            <View style={styles.phoneRow}>
              <View style={[styles.phoneField, { flex: 2 }]}>
                <TextInputField
                  label="Phone Number"
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChangeText={(text) => setFormData({ ...formData, phone: text })}
                  keyboardType="phone-pad"
                  error={validationErrors.phone}
                  touched={touched.phone}
                  containerStyle={styles.noMargin}
                />
              </View>
              <View style={[styles.phoneField, { flex: 1 }]}>
                <Text style={styles.phoneCountryLabel}>Country</Text>
                <TouchableOpacity style={styles.countrySelector}>
                  <Text style={styles.countrySelectorText}>{formData.phoneCountry}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Password */}
            <TextInputField
              label="Password"
              placeholder="Create a strong password"
              value={formData.password}
              onChangeText={handlePasswordChange}
              secureTextEntry
              error={validationErrors.password}
              touched={touched.password}
            />

            {/* Password Strength Indicator */}
            {formData.password && (
              <View style={styles.passwordStrengthContainer}>
                <View style={styles.strengthBars}>
                  {[1, 2, 3, 4, 5, 6].map((index) => (
                    <View
                      key={index}
                      style={[
                        styles.strengthBar,
                        {
                          backgroundColor:
                            index <= passwordStrength.score
                              ? getPasswordStrengthColor(passwordStrength.score)
                              : colors.gray200,
                        },
                      ]}
                    />
                  ))}
                </View>
                <Text
                  style={[
                    styles.strengthText,
                    { color: getPasswordStrengthColor(passwordStrength.score) },
                  ]}
                >
                  {passwordStrength.message}
                </Text>
              </View>
            )}

            {/* Confirm Password */}
            <TextInputField
              label="Confirm Password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
              secureTextEntry
              error={validationErrors.confirmPassword}
              touched={touched.confirmPassword}
            />

            {/* Sign Up Button */}
            <Button
              title="Create Account"
              onPress={handleSignUp}
              loading={isLoading}
              disabled={isLoading}
              size="lg"
              style={styles.signupButton}
            />
          </View>

          {/* Already have account */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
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
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
  },
  errorText: {
    ...typography.body2,
    color: colors.error,
  },
  form: {
    marginBottom: spacing.xl,
  },
  nameRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  nameField: {
    flex: 1,
  },
  noMargin: {
    marginVertical: 0,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginVertical: spacing.md,
  },
  phoneField: {
    justifyContent: 'flex-end',
  },
  phoneCountryLabel: {
    ...typography.body2,
    marginBottom: spacing.sm,
    color: colors.text,
    fontWeight: '600',
  },
  countrySelector: {
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
  },
  countrySelectorText: {
    ...typography.body1,
    color: colors.text,
    fontWeight: '600',
  },
  orgDetailsLabel: {
    ...typography.body2,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  orgDetailsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginVertical: spacing.md,
  },
  orgDetailsField: {
    flex: 1,
  },
  passwordStrengthContainer: {
    marginVertical: spacing.md,
    marginHorizontal: spacing.sm,
  },
  strengthBars: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  strengthText: {
    ...typography.caption,
    fontWeight: '600',
  },
  signupButton: {
    marginTop: spacing.lg,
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
