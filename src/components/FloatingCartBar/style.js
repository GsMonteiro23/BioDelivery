import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    cartBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    cartBarHome: {
        backgroundColor: colors.colorSurfaceCart,
        borderRadius: 15,
        marginHorizontal: 12,
        marginBottom: 12,
    },
    cartBarMenu: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 16,
        marginHorizontal: 16,
        marginBottom: 10,
        shadowColor: colors.colorBlack,
        shadowOpacity: 0.45,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 16,
        elevation: 8,
    },
    leftGroup: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    redCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.colorCrimson,
        alignItems: "center",
        justifyContent: "center",
    },
    bagIconHome: {
        width: 18,
        height: 22,
        tintColor: colors.colorWhite,
    },
    bagBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.colorSurfaceImage,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    bagIcon: {
        width: 16,
        height: 20,
    },
    countBadge: {
        position: "absolute",
        top: -4,
        right: -4,
        minWidth: 20,
        height: 16,
        borderRadius: 8,
        backgroundColor: colors.colorCrimson,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 5,
    },
    countText: {
        color: colors.colorWhite,
        fontSize: 10,
        fontWeight: "700",
    },
    infoGroup: {
        justifyContent: "center",
    },
    labelHome: {
        color: colors.colorWarmBeige,
        fontSize: 13,
        fontWeight: "600",
    },
    labelMenu: {
        color: colors.colorWarmBeige,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
    priceHome: {
        color: colors.colorWhite,
        fontSize: 21,
        fontWeight: "700",
    },
    priceMenu: {
        color: colors.colorOffWhite,
        fontSize: 18,
        fontWeight: "600",
    },
    ctaButton: {
        backgroundColor: colors.colorAmberPrimary,
        borderRadius: 14,
        height: 44,
        paddingHorizontal: 20,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },
    ctaButtonMenu: {
        borderRadius: 12,
    },
    ctaText: {
        color: colors.colorBlack,
        fontSize: 15,
        fontWeight: "700",
    },
    ctaTextMenu: {
        color: colors.colorAmberDarkText,
        fontSize: 14,
    },
    arrowIcon: {
        width: 12,
        height: 12,
    },
})
