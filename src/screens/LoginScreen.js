import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const [role, setRole] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();

    const handleLogin = () => {
        if (login(email, password, role)) {
            const screen = role === 'admin' ? 'AdminDashboard' : 'CashierDashboard';
            navigation.replace(screen);
        } else {
            Alert.alert('Error', 'Invalid credentials');
        }
    };

    if (!role) {
        return (
            <LinearGradient
                colors={['#0f172a', '#1e293b', '#334155']}
                style={styles.container}
            >
                <View style={styles.roleSelection}>
                    <Text style={styles.title}>QR Coupon System</Text>
                    <Text style={styles.subtitle}>Select your role to continue</Text>

                    <TouchableOpacity
                        style={styles.roleCard}
                        onPress={() => setRole('admin')}
                    >
                        <LinearGradient
                            colors={['#6366f1', '#8b5cf6']}
                            style={styles.roleGradient}
                        >
                            <Ionicons name="shield-checkmark" size={48} color="white" />
                            <Text style={styles.roleTitle}>Admin</Text>
                            <Text style={styles.roleDesc}>Manage system & analytics</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.roleCard}
                        onPress={() => setRole('cashier')}
                    >
                        <LinearGradient
                            colors={['#ec4899', '#f59e0b']}
                            style={styles.roleGradient}
                        >
                            <Ionicons name="scan" size={48} color="white" />
                            <Text style={styles.roleTitle}>Cashier</Text>
                            <Text style={styles.roleDesc}>Scan & redeem coupons</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </LinearGradient>
        );
    }

    return (
        <LinearGradient
            colors={['#0f172a', '#1e293b']}
            style={styles.container}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.loginForm}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => setRole(null)}
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>

                    <Text style={styles.loginTitle}>
                        {role === 'admin' ? 'Admin' : 'Cashier'} Login
                    </Text>

                    <View style={styles.inputContainer}>
                        <Ionicons name="mail" size={20} color="#94a3b8" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            placeholderTextColor="#64748b"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-closed" size={20} color="#94a3b8" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#64748b"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                                name={showPassword ? 'eye-off' : 'eye'}
                                size={20}
                                color="#94a3b8"
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.demoInfo}>
                        <Text style={styles.demoText}>Demo: {role}@demo.com / demo123</Text>
                    </View>

                    <TouchableOpacity onPress={handleLogin}>
                        <LinearGradient
                            colors={role === 'admin' ? ['#6366f1', '#8b5cf6'] : ['#ec4899', '#f59e0b']}
                            style={styles.loginButton}
                        >
                            <Text style={styles.loginButtonText}>Login</Text>
                            <Ionicons name="arrow-forward" size={20} color="white" />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    roleSelection: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#94a3b8',
        textAlign: 'center',
        marginBottom: 40,
    },
    roleCard: {
        marginBottom: 20,
        borderRadius: 20,
        overflow: 'hidden',
    },
    roleGradient: {
        padding: 30,
        alignItems: 'center',
    },
    roleTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 12,
    },
    roleDesc: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    loginForm: {
        width: '100%',
    },
    backButton: {
        marginBottom: 20,
    },
    loginTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 30,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: 'white',
        fontSize: 16,
    },
    demoInfo: {
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        padding: 12,
        borderRadius: 8,
        marginBottom: 20,
    },
    demoText: {
        color: '#a5b4fc',
        fontSize: 14,
        textAlign: 'center',
    },
    loginButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 12,
        gap: 8,
    },
    loginButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
