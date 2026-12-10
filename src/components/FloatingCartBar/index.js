import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"
import bagCartIcon from "../../assets/images/icon_bag_cart.png"
import arrowCartIcon from "../../assets/images/icon_arrow_cart.png"

export const FloatingCartBar = ({
    variant = "home",
    itemCount = 1,
    label = "1 Item adicionado",
    price = "R$ 34,90",
    onPress,
}) => {
    const isMenu = variant === "menu"

    return (
        <View style={[styles.cartBar, isMenu ? styles.cartBarMenu : styles.cartBarHome]}>
            <View style={styles.leftGroup}>
                {isMenu ? (
                    <View style={styles.bagBox}>
                        <Image source={bagCartIcon} style={styles.bagIcon} resizeMode="contain" />
                        <View style={styles.countBadge}>
                            <Text style={styles.countText}>{itemCount}</Text>
                        </View>
                    </View>
                ) : (
                    <View style={styles.redCircle}>
                        <Image source={bagCartIcon} style={styles.bagIconHome} resizeMode="contain" />
                    </View>
                )}

                <View style={styles.infoGroup}>
                    <Text style={isMenu ? styles.labelMenu : styles.labelHome}>{label}</Text>
                    <Text style={isMenu ? styles.priceMenu : styles.priceHome}>{price}</Text>
                </View>
            </View>

            <Pressable style={[styles.ctaButton, isMenu && styles.ctaButtonMenu]} onPress={onPress}>
                <Text style={[styles.ctaText, isMenu && styles.ctaTextMenu]}>Ver Sacola</Text>
                {isMenu ? (
                    <Image source={arrowCartIcon} style={styles.arrowIcon} resizeMode="contain" />
                ) : null}
            </Pressable>
        </View>
    )
}
