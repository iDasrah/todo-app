import {View, Text, Alert, TouchableOpacity} from 'react-native'
import React from 'react'
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import useTheme from '@/hooks/useTheme';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import {LinearGradient} from "expo-linear-gradient";
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const DangerZone = () => {
    const { colors } = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const router = useRouter();

    const removeAllTodos = useMutation(api.todos.clearAllTodos);

    const handleResetApp = async () => {
        Alert.alert("Reset App", "Are you sure you want to reset your app? This will delete all your todos and settings.", [
            {
                text: "Cancel",
                style: "cancel"
            },
            {
                text: "Reset",
                style: "destructive",
                onPress: async () => {
                    try {
                        const {deletedCount} = await removeAllTodos();
                        Alert.alert("Success", `${deletedCount} todo${deletedCount === 1 ? "" : "s"} have been deleted.`);
                        router.push("/");
                    } catch (error) {
                        Alert.alert("Error", "Failed to reset the app. Please try again later.");
                    }
                }
            }
        ])
    }

    return (
        <LinearGradient
            colors={colors.gradients.surface}
            style={settingsStyles.section}
        >
            <Text style={settingsStyles.sectionTitleDanger}>
                Danger Zone
            </Text>

            <TouchableOpacity
                style={[settingsStyles.actionButton, {borderBottomWidth: 0}]}
                onPress={handleResetApp}
                activeOpacity={0.7}
            >
                <View style={settingsStyles.actionLeft}>
                    <LinearGradient
                        colors={colors.gradients.danger}
                        style={settingsStyles.actionIcon}
                    >
                        <Ionicons name="trash" size={18} color="#fff" />
                    </LinearGradient>
                    <Text style={settingsStyles.actionTextDanger}>
                        Reset App
                    </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </TouchableOpacity>
        </LinearGradient>
    )
}
export default DangerZone
