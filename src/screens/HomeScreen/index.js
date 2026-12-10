import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./style"
import { HeaderBar } from "../../components/HeaderBar"
import { CardHighlight } from "../../components/CardHighlight"
import { FloatingCartBar } from "../../components/FloatingCartBar"
import { BottomNav } from "../../components/BottomNav"
import burgerDarkBacon from "../../assets/images/burger_dark_bacon.png"
import burgerRucula from "../../assets/images/burger_rucula.png"
import starHomeIcon from "../../assets/images/icon_star_home.png"
import arrowHomeIcon from "../../assets/images/icon_arrow_home.png"
import couponIcon from "../../assets/images/icon_coupon.png"
import catBurgerIcon from "../../assets/images/icon_cat_burger.png"
import catBaguetteIcon from "../../assets/images/icon_cat_baguette.png"
import flameSectionIcon from "../../assets/images/icon_flame_section.png"
import clockHomeIcon from "../../assets/images/icon_clock_home.png"

export const HomeScreen = () => {
    const navigation = useNavigation()
    const [searchText, setSearchText] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("burgers")
    const [copiedCoupon, setCopiedCoupon] = useState(false)
    const [cartCount, setCartCount] = useState(1)
    const [cartTotal, setCartTotal] = useState(34.9)

    const formatPrice = (value) => {
        return `R$ ${value.toFixed(2).replace(".", ",")}`
    }

    const handleAddItem = (price) => {
        setCartCount((prev) => prev + 1)
        setCartTotal((prev) => prev + price)
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <HeaderBar
                address="Av.Paulista,1000-Apto 42"
                searchValue={searchText}
                onChangeSearch={setSearchText}
                onPressBag={() => navigation.navigate("products")}
                onPressProfile={() => navigation.navigate("login")}
                onPressFilter={() => navigation.navigate("products")}
            />

            <ScrollView contentContainerStyle={styles.containerHomeScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.promoBanner}>
                    <View style={styles.promoLeft}>
                        <View style={styles.promoTopBadges}>
                            <View style={styles.discountBadge}>
                                <Text style={styles.discountBadgeText}>20% OFF HOJE</Text>
                            </View>
                            <View style={styles.promoRatingRow}>
                                <Image source={starHomeIcon} style={styles.promoStarIcon} resizeMode="contain" />
                                <Text style={styles.promoRatingText}>4.9</Text>
                            </View>
                        </View>

                        <Text style={styles.promoTitle}>Combo Smash{"\n"}Manel</Text>
                        <Text style={styles.promoDescription} numberOfLines={2}>
                            Pão australiano tostado, duplo smash, cascata de cheddar e...
                        </Text>

                        <Pressable style={styles.promoButton} onPress={() => navigation.navigate("products")}>
                            <Text style={styles.promoButtonText}>Pedir Agora</Text>
                            <Image source={arrowHomeIcon} style={styles.promoArrowIcon} resizeMode="contain" />
                        </Pressable>
                    </View>

                    <Image source={burgerDarkBacon} style={styles.promoImage} resizeMode="cover" />
                </View>

                <View style={styles.couponCard}>
                    <View style={styles.couponLeft}>
                        <View style={styles.couponIconBox}>
                            <Image source={couponIcon} style={styles.couponIcon} resizeMode="contain" />
                        </View>
                        <View style={styles.couponTexts}>
                            <Text style={styles.couponLabel}>CUPOM ATIVO</Text>
                            <Text style={styles.couponCode}>PRIMEIRACOMPRA R$10 OFF</Text>
                        </View>
                    </View>

                    <Pressable style={styles.copyButton} onPress={() => setCopiedCoupon(true)}>
                        <Text style={styles.copyButtonText}>{copiedCoupon ? "Copiado" : "Copiar"}</Text>
                    </Pressable>
                </View>

                <View style={styles.sectionBlock}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={styles.sectionTitleLarge}>Categorias</Text>
                        <Pressable onPress={() => navigation.navigate("products")}>
                            <Text style={styles.seeAllText}>Ver todas</Text>
                        </Pressable>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
                        <Pressable
                            style={[styles.categoryPill, selectedCategory === "burgers" && styles.categoryPillActive]}
                            onPress={() => setSelectedCategory("burgers")}
                        >
                            <Image source={catBurgerIcon} style={styles.categoryBurgerIcon} resizeMode="contain" />
                            <Text style={[styles.categoryText, selectedCategory === "burgers" && styles.categoryTextActive]}>
                                Burgrs Artesanais
                            </Text>
                        </Pressable>

                        <Pressable
                            style={[styles.categoryPill, selectedCategory === "baguetes" && styles.categoryPillActive]}
                            onPress={() => setSelectedCategory("baguetes")}
                        >
                            <Image source={catBaguetteIcon} style={styles.categoryBaguetteIcon} resizeMode="contain" />
                            <Text style={[styles.categoryText, selectedCategory === "baguetes" && styles.categoryTextActive]}>
                                Baguetes Especiais
                            </Text>
                        </Pressable>
                    </ScrollView>
                </View>

                <View style={styles.sectionBlock}>
                    <View style={styles.sectionHeaderRow}>
                        <View style={styles.sectionTitleWithIcon}>
                            <Image source={flameSectionIcon} style={styles.sectionFlameIcon} resizeMode="contain" />
                            <Text style={styles.sectionTitleMedium}>Mais Pedidos da Galera</Text>
                        </View>
                        <Text style={styles.sectionTagRight}>Top Bar Manel</Text>
                    </View>

                    <View style={styles.highlightsRow}>
                        <CardHighlight
                            image={burgerRucula}
                            title="Rúcula classic"
                            description="Pão brioche selado, hamburgue 160g,cebola roxa fresca...."
                            price="R$ 20,00"
                            onPressAdd={() => handleAddItem(20)}
                        />
                        <CardHighlight
                            image={burgerDarkBacon}
                            title="Dark Bacon Vulcão"
                            description="Pão black artesanal polvilhado,torrente de....."
                            price="R$ 34,90"
                            onPressAdd={() => handleAddItem(34.9)}
                        />
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={styles.sectionTitleLarge}>Peça Novamente</Text>
                        <Text style={styles.sectionTagRight}>Último pedido #4812</Text>
                    </View>

                    <View style={styles.reorderCard}>
                        <View style={styles.reorderTopRow}>
                            <View style={styles.reorderThumb} />
                            <View style={styles.reorderInfo}>
                                <Text style={styles.reorderTitle}>1x Manel Classic + Fritas Rústicas</Text>
                                <Text style={styles.reorderSubtitle}>Entregue no sábado passado</Text>
                            </View>
                        </View>

                        <Text style={styles.reorderPrice}>R$ 44,99</Text>

                        <View style={styles.reorderFooter}>
                            <View style={styles.estimateRow}>
                                <Image source={clockHomeIcon} style={styles.clockIcon} resizeMode="contain" />
                                <Text style={styles.estimateLabel}>Tempo estimado: </Text>
                                <Text style={styles.estimateTime}>30-45 min</Text>
                            </View>

                            <Pressable style={styles.repeatButton} onPress={() => handleAddItem(44.99)}>
                                <Text style={styles.repeatButtonText}>Repetir</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <FloatingCartBar
                variant="home"
                itemCount={cartCount}
                label={cartCount === 1 ? "1 Item adicionado" : `${cartCount} Itens adicionados`}
                price={formatPrice(cartTotal)}
                onPress={() => navigation.navigate("products")}
            />

            <BottomNav activeTab="home" />
        </SafeAreaView>
    )
}
