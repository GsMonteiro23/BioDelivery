import { Image, Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonSecondary = ({ title, onPress, icon, style, textStyle }) => {
    return (
        <Pressable style={[styles.btnSecondary, style]} onPress={onPress}>
            {icon ? <Image source={icon} style={styles.iconBtn} resizeMode="contain" /> : null}
            <Text style={[styles.txtBtnSecondary, textStyle]}>{title}</Text>
        </Pressable>
    )
}
