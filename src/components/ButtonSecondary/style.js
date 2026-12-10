import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    btnSecondary: {
        backgroundColor: colors.colorSurfaceCard,
        paddingVertical: 16,
        paddingHorizontal: 16,
        width: "100%",
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
    },
    txtBtnSecondary: {
        textAlign: "center",
        fontSize: 16,
        fontWeight: "500",
        color: colors.colorWhite,
    },
    iconBtn: {
        width: 18,
        height: 18,
    },
})
