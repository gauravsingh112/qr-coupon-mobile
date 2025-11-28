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

export default function AdminDashboard({ navigation }) {
    const { user, logout } = useAuth();

    const stats = [
        { title: 'Total Coupons', value: '10,234', icon: 'ticket', color: ['#6366f1', '#8b5cf6'] },
        { title: 'Active Users', value: '1,543', icon: 'people', color: ['#ec4899', '#f59e0b'] },
        { title: 'Redemption Rate', value: '87%', icon: 'trending-up', color: ['#10b981', '#06b6d4'] },
        { title: 'Revenue Impact', value: '$45.2K', icon: 'cash', color: ['#f59e0b', '#ef4444'] },
    ];

    const handleLogout = () => {
        logout();
        navigation.replace('Login');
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
                        <Text style={styles.greeting}>Welcome back,</Text>
                        <Text style={styles.userName}>Admin</Text>
                    </View>
                    <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                        <Ionicons name="log-out-outline" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Stats Grid */}
                <Text style={styles.sectionTitle}>Analytics Overview</Text>
                <View style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <View key={index} style={styles.statCard}>
                            <LinearGradient
                                colors={stat.color}
                                style={styles.statGradient}
                            >
                                <Ionicons name={stat.icon} size={32} color="white" />
                                <Text style={styles.statValue}>{stat.value}</Text>
                                <Text style={styles.statTitle}>{stat.title}</Text>
                            </LinearGradient>
                        </View>
                    ))}
                </View>

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <TouchableOpacity style={styles.actionCard}>
                    <View style={styles.actionContent}>
                        <View style={styles.actionIcon}>
                            <Ionicons name="add-circle" size={24} color="#6366f1" />
                        </View>
                        <View style={styles.actionText}>
                            <Text style={styles.actionTitle}>Create New Campaign</Text>
                            <Text style={styles.actionDesc}>Launch a new coupon campaign</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#64748b" />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionCard}>
                    <View style={styles.actionContent}>
                        <View style={styles.actionIcon}>
                            <Ionicons name="bar-chart" size={24} color="#ec4899" />
                        </View>
                        <View style={styles.actionText}>
                            <Text style={styles.actionTitle}>View Reports</Text>
                            <Text style={styles.actionDesc}>Detailed analytics and insights</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#64748b" />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionCard}>
                    <View style={styles.actionContent}>
                        <View style={styles.actionIcon}>
                            <Ionicons name="settings" size={24} color="#10b981" />
                        </View>
                        <View style={styles.actionText}>
                            <Text style={styles.actionTitle}>Settings</Text>
                            <Text style={styles.actionDesc}>Manage system preferences</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#64748b" />
                    </View>
                </TouchableOpacity>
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
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 16,
        marginTop: 10,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statCard: {
        width: '48%',
        marginBottom: 15,
        borderRadius: 16,
        overflow: 'hidden',
    },
    statGradient: {
        padding: 20,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 8,
    },
    statTitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    actionCard: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    actionContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    actionText: {
        flex: 1,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
        marginBottom: 2,
    },
    actionDesc: {
        fontSize: 14,
        color: '#94a3b8',
    },
});
