import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"

export const CardHighlight = ({ image, title, description, price, onPressAdd }) => {
    return (
        <View style={styles.cardContainer}>
            <Image source={image} style={styles.imgProduct} resizeMode="cover" />

            <View style={styles.cardBody}>
                <View style={styles.textBlock}>
                    <Text style={styles.titleProduct} numberOfLines={1}>{title}</Text>
                    <Text style={styles.descriptionProduct} numberOfLines={2}>{description}</Text>
                </View>

                <View style={styles.footerRow}>
                    <Text style={styles.priceProduct}>{price}</Text>
                    <Pressable style={styles.btnAdd} onPress={onPressAdd}>
                        <Text style={styles.txtBtnAdd}>+</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}
