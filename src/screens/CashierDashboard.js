import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function CashierDashboard({ navigation }) {
    const { user, logout } = useAuth();

    const recentCoupons = [
        { id: 'CPN-1234', customer: 'John Doe', status: 'redeemed', amount: '$10' },
        { id: 'CPN-1235', customer: 'Jane Smith', status: 'pending', amount: '$15' },
        { id: 'CPN-1236', customer: 'Bob Johnson', status: 'redeemed', amount: '$20' },
    ];

    const handleLogout = () => {
        logout();
        navigation.replace('Login');
    };

    const handleScanQR = () => {
        navigation.navigate('QRScanner');
    };

    return (
        <LinearGradient
            colors={['#0f172a', '#1e293b']}
            style={styles.container}
        >
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Welcome,</Text>
                        <Text style={styles.userName}>Cashier</Text>
                    </View>
                    <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                        <Ionicons name="log-out-outline" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Scan Button */}
                <TouchableOpacity onPress={handleScanQR}>
                    <LinearGradient
                        colors={['#ec4899', '#f59e0b']}
                        style={styles.scanButton}
                    >
                        <Ionicons name="scan" size={48} color="white" />
                        <Text style={styles.scanButtonText}>Scan QR Code</Text>
                        <Text style={styles.scanButtonDesc}>Tap to scan and redeem coupon</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Recent Coupons */}
                <Text style={styles.sectionTitle}>Recent Coupons</Text>
                {recentCoupons.map((coupon, index) => (
                    <View key={index} style={styles.couponCard}>
                        <View style={styles.couponHeader}>
                            <View>
                                <Text style={styles.couponId}>{coupon.id}</Text>
                                <Text style={styles.couponCustomer}>{coupon.customer}</Text>
                            </View>
                            <View style={styles.couponRight}>
                                <Text style={styles.couponAmount}>{coupon.amount}</Text>
                                <View style={[
                                    styles.statusBadge,
                                    coupon.status === 'redeemed' ? styles.statusRedeemed : styles.statusPending
                                ]}>
                                    <Text style={styles.statusText}>
                                        {coupon.status === 'redeemed' ? '✓ Redeemed' : '⏱ Pending'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
        padding: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    greeting: {
        fontSize: 16,
        color: '#94a3b8',
    },
    userName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
    },
    logoutButton: {
        padding: 10,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 12,
    },
    scanButton: {
        padding: 40,
        borderRadius: 20,
        alignItems: 'center',
        marginBottom: 30,
    },
    scanButtonText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 12,
    },
    scanButtonDesc: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 16,
    },
    couponCard: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    couponHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    couponId: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
        marginBottom: 4,
    },
    couponCustomer: {
        fontSize: 14,
        color: '#94a3b8',
    },
    couponRight: {
        alignItems: 'flex-end',
    },
    couponAmount: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#10b981',
        marginBottom: 4,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusRedeemed: {
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
    },
    statusPending: {
        backgroundColor: 'rgba(251, 191, 36, 0.2)',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: 'white',
    },
});
