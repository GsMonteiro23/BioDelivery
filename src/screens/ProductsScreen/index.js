import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./style"
import { HeaderBar } from "../../components/HeaderBar"
import { CardProduct } from "../../components/CardProduct"
import { FloatingCartBar } from "../../components/FloatingCartBar"
import { BottomNav } from "../../components/BottomNav"
import { colors } from "../../themes/colors"

import utensilsIcon from "../../assets/images/icon_utensils.png"
import starBadgeIcon from "../../assets/images/icon_star_badge.png"

import menuClassicCheddar from "../../assets/images/menu_classic_cheddar.png"
import menuDarkBacon from "../../assets/images/menu_dark_bacon.png"
import menuBagueteCostela from "../../assets/images/menu_baguete_costela.png"
import menuMonsterCheddar from "../../assets/images/menu_monster_cheddar.png"
import menuBlackBurger from "../../assets/images/menu_black_burger.png"
import menuOnionRing from "../../assets/images/menu_onion_ring.png"

import badgeTradicionalIcon from "../../assets/images/icon_badge_tradicional.png"
import clockMenuIcon from "../../assets/images/icon_clock_menu.png"
import flameBadgeIcon from "../../assets/images/icon_flame_badge.png"
import badgeBagueteIcon from "../../assets/images/icon_badge_baguete.png"
import rulerIcon from "../../assets/images/icon_ruler.png"
import badgeFritasIcon from "../../assets/images/icon_badge_fritas.png"
import divideIcon from "../../assets/images/icon_divide.png"
import badgeBlackBunIcon from "../../assets/images/icon_badge_blackbun.png"
import autoralIcon from "../../assets/images/icon_autoral.png"
import badgeCrocanteIcon from "../../assets/images/icon_badge_crocante.png"
import bestsellerIcon from "../../assets/images/icon_bestseller.png"

const CATEGORIES = [
    { id: "todos", label: "Todos (24)" },
    { id: "burgers", label: "Burgers Artesanais (8)" },
    { id: "baguetes", label: "Baguetes (4)" },
    { id: "porcoes", label: "Porções (6)" },
    { id: "bebidas", label: "Bebidas (6)" },
]

const MENU_ITEMS = [
    {
        id: "1",
        category: "burgers",
        image: menuClassicCheddar,
        badgeText: "TRADICIONAL",
        badgeIcon: badgeTradicionalIcon,
        badgeVariant: "dark",
        badgeTextColor: colors.colorGoldBadge,
        title: "Manel Classic Cheddar",
        price: "R$ 34,90",
        numericPrice: 34.9,
        description: "Pão brioche artesanal tostado na manteiga, blend 160g smash prensado, cheddar cremoso, fatias finas de...",
        metaIcon: clockMenuIcon,
        metaText: "20-30 min",
    },
    {
        id: "2",
        category: "burgers",
        image: menuDarkBacon,
        badgeText: "DESTAQUE DA CASA",
        badgeIcon: flameBadgeIcon,
        badgeVariant: "highlight",
        title: "Dark Bacon Vulcão",
        subtitle: "BURGER AUSTRALIANO",
        price: "R$ 42,90",
        numericPrice: 42.9,
        description: "Pão australiano artesanal com polvilhado maltado, duplo smash 120g, cascata transbordante de queijo cheddar e...",
        tagText: "Super Queijudo",
        isCustomize: true,
    },
    {
        id: "3",
        category: "baguetes",
        image: menuBagueteCostela,
        badgeText: "BAGUETE GRATINADA",
        badgeIcon: badgeBagueteIcon,
        badgeVariant: "dark",
        badgeTextColor: colors.colorAmberLight,
        title: "Baguete de Costela Desfiada",
        price: "R$ 38,50",
        numericPrice: 38.5,
        description: "Pão baguete tostado com crosta crocante de parmesão, queijo prato fundido, vinagrete suave, farta costela...",
        metaIcon: rulerIcon,
        metaText: "Tamanho Especial (25cm)",
    },
    {
        id: "4",
        category: "burgers",
        image: menuMonsterCheddar,
        badgeText: "ACOMPANHA FRITAS",
        badgeIcon: badgeFritasIcon,
        badgeVariant: "highlight",
        title: "Monster Cheddar Crunch",
        price: "R$ 46,00",
        numericPrice: 46.0,
        description: "Burger com cobertura gratinada de queijos nobres, servido em cama generosa de batatas fritas palito super...",
        metaIcon: divideIcon,
        metaText: "Ideal para dividir",
    },
    {
        id: "5",
        category: "burgers",
        image: menuBlackBurger,
        badgeText: "BLACK BUN",
        badgeIcon: badgeBlackBunIcon,
        badgeVariant: "dark",
        badgeTextColor: colors.colorGoldBadge,
        title: "Black Burger Especial",
        price: "R$ 39,90",
        numericPrice: 39.9,
        description: "Pão australiano especial escuro tostado no ponto, duplo blend bovino 140g grelhado, camada farta de queijo...",
        metaIcon: autoralIcon,
        metaText: "Receita Autoral",
    },
    {
        id: "6",
        category: "burgers",
        image: menuOnionRing,
        badgeText: "MEGA CROCANTE",
        badgeIcon: badgeCrocanteIcon,
        badgeVariant: "dark",
        badgeTextColor: colors.colorAmberLight,
        title: "Onion Ring Tower",
        price: "R$ 39,90",
        numericPrice: 39.9,
        description: "Burger artesanal grelhado no carvão, queijo prato derretido, torre de anéis gigantes de cebola empanada...",
        metaIcon: bestsellerIcon,
        metaText: "Mais Vendido",
    },
]

export const ProductsScreen = () => {
    const navigation = useNavigation()
    const [searchText, setSearchText] = useState("")
    const [activeCategory, setActiveCategory] = useState("todos")
    const [cartCount, setCartCount] = useState(2)
    const [cartTotal, setCartTotal] = useState(77.8)

    const formatPrice = (value) => {
        return `R$ ${value.toFixed(2).replace(".", ",")}`
    }

    const filteredItems = MENU_ITEMS.filter((item) => {
        const matchesCategory = activeCategory === "todos" || item.category === activeCategory
        const query = searchText.trim().toLowerCase()
        const matchesSearch =
            !query ||
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        return matchesCategory && matchesSearch
    })

    const handleAddToCart = (item) => {
        setCartCount((prev) => prev + 1)
        setCartTotal((prev) => prev + item.numericPrice)
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <HeaderBar
                address="Av. Paulista, 1000 - Apto 42"
                searchValue={searchText}
                onChangeSearch={setSearchText}
                onPressProfile={() => navigation.navigate("login")}
            />

            <View style={styles.filterBarContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterBarScroll}
                >
                    {CATEGORIES.map((category) => {
                        const isActive = activeCategory === category.id
                        return (
                            <Pressable
                                key={category.id}
                                style={[styles.filterPill, isActive && styles.filterPillActive]}
                                onPress={() => setActiveCategory(category.id)}
                            >
                                {category.id === "todos" ? (
                                    <Image source={utensilsIcon} style={styles.filterUtensilsIcon} resizeMode="contain" />
                                ) : null}
                                <Text style={[styles.filterPillText, isActive && styles.filterPillTextActive]}>
                                    {category.label}
                                </Text>
                            </Pressable>
                        )
                    })}
                </ScrollView>
            </View>

            <ScrollView contentContainerStyle={styles.containerProductsScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.sectionHeader}>
                    <View style={styles.sectionHeaderLeft}>
                        <Text style={styles.sectionTitle}>Cardápio do Manel</Text>
                        <Text style={styles.sectionSubtitle}>
                            Carne na brasa, pão artesanal &amp; queijo derretido
                        </Text>
                    </View>

                    <View style={styles.ratingBadge}>
                        <Image source={starBadgeIcon} style={styles.ratingBadgeIcon} resizeMode="contain" />
                        <Text style={styles.ratingBadgeText}>4.9 ★{"\n"}(820+)</Text>
                    </View>
                </View>

                <View style={styles.productsList}>
                    {filteredItems.map((item) => (
                        <CardProduct
                            key={item.id}
                            image={item.image}
                            badgeText={item.badgeText}
                            badgeIcon={item.badgeIcon}
                            badgeVariant={item.badgeVariant}
                            badgeTextColor={item.badgeTextColor}
                            title={item.title}
                            subtitle={item.subtitle}
                            price={item.price}
                            description={item.description}
                            metaIcon={item.metaIcon}
                            metaText={item.metaText}
                            tagText={item.tagText}
                            isCustomize={item.isCustomize}
                            onPressAction={() => handleAddToCart(item)}
                        />
                    ))}
                </View>
            </ScrollView>

            <FloatingCartBar
                variant="menu"
                itemCount={cartCount}
                label="SUBTOTAL"
                price={formatPrice(cartTotal)}
            />

            <BottomNav activeTab="products" />
        </SafeAreaView>
    )
}
