import { createSettingsStyles } from '@/assets/styles/setting.styles'
import DangerZone from '@/components/DangerZone'
import Preferences from '@/components/Preferences'
import ProgresStats from '@/components/ProgresStats'
import useTheme from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

function SettingsScreen() {

  const {colors} = useTheme()

  const settingStyles = createSettingsStyles(colors)
  return (
    <LinearGradient colors={colors.gradients.background} style={settingStyles.container}>
      <SafeAreaView style={settingStyles.safeArea}>
        {/* Header  */}
        <View style={settingStyles.header}>
          <View style={settingStyles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={settingStyles.iconContainer}>
              <Ionicons name='settings' size={28} color="#ffffff"/>
            </LinearGradient>
            <Text style={settingStyles.title}>Settings</Text>
          </View>
        </View>

        <ScrollView
        style={settingStyles.scrollView}
        contentContainerStyle={settingStyles.content}
        showsVerticalScrollIndicator={false}
        >
          <ProgresStats />

          {/* PREFERENCES  */}
          <Preferences />
          
          <DangerZone />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  )
}

export default SettingsScreen