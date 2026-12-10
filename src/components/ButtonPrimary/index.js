import { Image, Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonPrimary = ({ title, onPress, icon, style, textStyle }) => {
    return (
        <Pressable style={[styles.btnPrimary, style]} onPress={onPress}>
            <Text style={[styles.txtBtnPrimary, textStyle]}>{title}</Text>
            {icon ? <Image source={icon} style={styles.iconBtn} resizeMode="contain" /> : null}
        </Pressable>
    )
}
