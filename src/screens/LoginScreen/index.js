import { useState } from "react"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./style"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { ButtonSecondary } from "../../components/ButtonSecondary"
import { colors } from "../../themes/colors"
import logoManel from "../../assets/images/logo_manel.png"
import loyaltyStarIcon from "../../assets/images/icon_loyalty_star.png"
import idCardIcon from "../../assets/images/icon_id_card.png"
import lockIcon from "../../assets/images/icon_lock.png"
import eyeIcon from "../../assets/images/icon_eye.png"
import arrowDarkIcon from "../../assets/images/icon_arrow_dark.png"
import googleIcon from "../../assets/images/icon_google.png"
import smsIcon from "../../assets/images/icon_sms.png"

export const LoginScreen = () => {
    const navigation = useNavigation()
    const [identifier, setIdentifier] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.containerLoginScreen} showsVerticalScrollIndicator={false}>
                <Image source={logoManel} style={styles.logoImage} resizeMode="cover" />

                <Text style={styles.loginSubtitle}>
                    Faça login para acompanhar seus pedidos em tempo real e acumulas pontos no clube Manel.
                </Text>

                <View style={styles.badgePill}>
                    <Text style={styles.badgeText}>AUTENTICIDADE &amp; BRASA DESDE 2018</Text>
                </View>

                <Text style={styles.titleText}>Bem-vindo de volta!</Text>

                <View style={styles.loyaltyCard}>
                    <View style={styles.loyaltyIconBox}>
                        <Image source={loyaltyStarIcon} style={styles.loyaltyIcon} resizeMode="contain" />
                    </View>
                    <View style={styles.loyaltyTexts}>
                        <Text style={styles.loyaltyTitle}>Pontos acumulados na brasa</Text>
                        <Text style={styles.loyaltyDescription}>
                            Cada R$ 1 em pedidos = 1 ponto trocável por burgers
                        </Text>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>E-mail ou WhatsApp</Text>
                        <View style={styles.inputBox}>
                            <Image source={idCardIcon} style={styles.inputIcon} resizeMode="contain" />
                            <TextInput
                                style={styles.textInput}
                                value={identifier}
                                onChangeText={setIdentifier}
                                placeholder="(11) 98765-4321 ou seu@email.com"
                                placeholderTextColor={colors.colorWarmGray}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    <View style={styles.fieldGroup}>
                        <View style={styles.passwordLabelRow}>
                            <Text style={styles.fieldLabel}>Senha</Text>
                            <Pressable>
                                <Text style={styles.forgotText}>Esqueci minha senha</Text>
                            </Pressable>
                        </View>

                        <View style={styles.inputBox}>
                            <Image source={lockIcon} style={styles.lockIcon} resizeMode="contain" />
                            <TextInput
                                style={styles.textInput}
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Digite sua senha de acesso"
                                placeholderTextColor={colors.colorWarmGray}
                                secureTextEntry={!showPassword}
                            />
                            <Pressable
                                style={styles.eyeButton}
                                onPress={() => setShowPassword(!showPassword)}
                            >
                                <Image source={eyeIcon} style={styles.eyeIcon} resizeMode="contain" />
                            </Pressable>
                        </View>
                    </View>

                    <ButtonPrimary
                        title="Entrar na Minha Conta"
                        icon={arrowDarkIcon}
                        onPress={() => navigation.navigate("home")}
                        style={styles.submitButton}
                        textStyle={styles.submitButtonText}
                    />
                </View>

                <View style={styles.dividerRow}>
                    <View style={styles.dividerLine} />
                    <View style={styles.dividerBadge}>
                        <Text style={styles.dividerText}>OU ACESSE RAPIDAMENTE COM</Text>
                    </View>
                    <View style={styles.dividerLine} />
                </View>

                <View style={styles.socialContainer}>
                    <ButtonSecondary
                        title="Continuar com Google"
                        icon={googleIcon}
                        onPress={() => navigation.navigate("home")}
                        style={styles.socialButton}
                        textStyle={styles.socialButtonText}
                    />

                    <ButtonSecondary
                        title="Entrar com Código SMS / WhatsApp"
                        icon={smsIcon}
                        onPress={() => navigation.navigate("home")}
                        style={styles.socialButton}
                        textStyle={styles.socialButtonText}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
