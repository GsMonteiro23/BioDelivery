import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./style"
import homeActiveIcon from "../../assets/images/icon_nav_home_active.png"
import homeInactiveIcon from "../../assets/images/icon_nav_home_inactive.png"
import menuIcon from "../../assets/images/icon_nav_menu.png"
import ordersIcon from "../../assets/images/icon_nav_orders.png"
import profileIcon from "../../assets/images/icon_nav_profile.png"

export const BottomNav = ({ activeTab = "home" }) => {
    const navigation = useNavigation()

    return (
        <View style={styles.navContainer}>
            <Pressable style={styles.navItem} onPress={() => navigation.navigate("home")}>
                <Image
                    source={activeTab === "home" ? homeActiveIcon : homeInactiveIcon}
                    style={styles.navIcon}
                    resizeMode="contain"
                />
                <Text style={[styles.navLabel, activeTab === "home" && styles.navLabelActive]}>
                    Início
                </Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("products")}>
                <Image
                    source={menuIcon}
                    style={[styles.navIcon, activeTab === "products" && styles.navIconActive]}
                    resizeMode="contain"
                />
                <Text style={[styles.navLabel, activeTab === "products" && styles.navLabelActive]}>
                    Cardápio
                </Text>
            </Pressable>

            <Pressable style={styles.navItem}>
                <Image source={ordersIcon} style={styles.navIcon} resizeMode="contain" />
                <Text style={styles.navLabel}>Pedidos</Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("login")}>
                <Image source={profileIcon} style={styles.navIcon} resizeMode="contain" />
                <Text style={styles.navLabel}>Perfil</Text>
            </Pressable>
        </View>
    )
}
