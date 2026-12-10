import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: colors.colorAmberPrimary,
        paddingVertical: 16,
        paddingHorizontal: 20,
        width: "100%",
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    txtBtnPrimary: {
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600",
        color: colors.colorBlack,
    },
    iconBtn: {
        width: 14,
        height: 14,
    },
})
