import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    cardContainer: {
        flex: 1,
        backgroundColor: colors.colorSurfaceCard,
        borderRadius: 20,
        overflow: "hidden",
    },
    imgProduct: {
        width: "100%",
        height: 168,
    },
    cardBody: {
        padding: 12,
        gap: 10,
        justifyContent: "space-between",
        flex: 1,
    },
    textBlock: {
        gap: 4,
    },
    titleProduct: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.colorWhite,
    },
    descriptionProduct: {
        fontSize: 12,
        fontWeight: "500",
        color: colors.colorWarmBeige,
        lineHeight: 16,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 2,
    },
    priceProduct: {
        fontSize: 18,
        fontWeight: "700",
        color: colors.colorAmberLight,
    },
    btnAdd: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: colors.colorAmberPrimary,
        alignItems: "center",
        justifyContent: "center",
    },
    txtBtnAdd: {
        fontSize: 22,
        fontWeight: "600",
        color: colors.colorSurfaceCard,
        lineHeight: 24,
    },
})
