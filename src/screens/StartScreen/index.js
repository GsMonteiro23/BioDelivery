import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./style"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { ButtonSecondary } from "../../components/ButtonSecondary"
import logoManel from "../../assets/images/logo_manel.png"
import burgerDarkBacon from "../../assets/images/burger_dark_bacon.png"
import starIcon from "../../assets/images/icon_star_start.png"
import stopwatchBodyIcon from "../../assets/images/icon_stopwatch_body.png"
import stopwatchTopIcon from "../../assets/images/icon_stopwatch_top.png"
import flashIcon from "../../assets/images/icon_flash.png"
import beerIcon from "../../assets/images/icon_beer.png"

export const StartScreen = () => {
    const navigation = useNavigation()

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.bottomBackdrop} />
            <ScrollView contentContainerStyle={styles.containerStartScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.topBadge}>
                    <Text style={styles.topBadgeText}>GASTROBAR COZINHA NA BRASA</Text>
                </View>

                <Image source={logoManel} style={styles.logoImage} resizeMode="cover" />

                <View style={styles.heroCard}>
                    <Image source={burgerDarkBacon} style={styles.heroImage} resizeMode="cover" />

                    <View style={styles.ratingBar}>
                        <View style={styles.ratingLeft}>
                            <Image source={starIcon} style={styles.starIcon} resizeMode="contain" />
                            <Text style={styles.ratingScore}>4.9</Text>
                            <Text style={styles.ratingCount}>(+ 1.200 avaliações)</Text>
                        </View>

                        <View style={styles.ratingRight}>
                            <View style={styles.stopwatchBox}>
                                <Image source={stopwatchTopIcon} style={styles.stopwatchTop} resizeMode="contain" />
                                <Image source={stopwatchBodyIcon} style={styles.stopwatchBody} resizeMode="contain" />
                            </View>
                            <Text style={styles.deliveryTime}>35-45 min</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.headlineContainer}>
                    <Text style={styles.headlineWhite}>O Sabor da Brasa</Text>
                    <Text style={styles.headlineAmber}>na Sua Mesa</Text>
                    <Text style={styles.subtitleText}>
                        Hambúrgueres artesanais, baguetes recheadas{"\n"}e porções com receitas exclucivas do Manel.
                    </Text>
                </View>

                <View style={styles.featuresRow}>
                    <View style={styles.featureCard}>
                        <View style={styles.featureIconBox}>
                            <Image source={flashIcon} style={styles.featureIcon} resizeMode="contain" />
                        </View>
                        <View style={styles.featureTexts}>
                            <Text style={styles.featureTitle} numberOfLines={1}>Entrega Ágil</Text>
                            <Text style={styles.featureSubtitle} numberOfLines={1}>Quentinho até vo...</Text>
                        </View>
                    </View>

                    <View style={styles.featureCard}>
                        <View style={styles.featureIconBox}>
                            <Image source={beerIcon} style={styles.featureIcon} resizeMode="contain" />
                        </View>
                        <View style={styles.featureTexts}>
                            <Text style={styles.featureTitle} numberOfLines={1}>Chopp Trincando</Text>
                            <Text style={styles.featureSubtitle} numberOfLines={1}>Gelado no ponto</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.actionsContainer}>
                    <ButtonPrimary
                        title="Ver Cardapio & Pedir"
                        onPress={() => navigation.navigate("products")}
                        style={styles.btnPrimaryLarge}
                        textStyle={styles.txtBtnPrimaryLarge}
                    />

                    <ButtonSecondary
                        title="Já tenho uma conta / Entrar"
                        onPress={() => navigation.navigate("login")}
                        style={styles.btnSecondaryLarge}
                    />

                    <Pressable style={styles.visitorButton} onPress={() => navigation.navigate("home")}>
                        <Text style={styles.visitorText}>Continuar como Visitante</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
