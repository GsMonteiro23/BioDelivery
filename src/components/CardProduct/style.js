import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: colors.colorSurfaceCard,
        borderRadius: 12,
        overflow: "hidden",
        width: "100%",
    },
    imageWrapper: {
        width: "100%",
        height: 220,
        backgroundColor: colors.colorSurfaceImage,
        position: "relative",
    },
    imgProduct: {
        width: "100%",
        height: "100%",
    },
    imageBottomFade: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 55,
        backgroundColor: "rgba(32, 31, 31, 0.35)",
    },
    badgePill: {
        position: "absolute",
        top: 12,
        left: 12,
        backgroundColor: "rgba(14, 14, 14, 0.82)",
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    badgePillHighlight: {
        backgroundColor: colors.colorCrimson,
    },
    badgeIcon: {
        width: 11,
        height: 11,
    },
    badgeText: {
        color: colors.colorGoldBadge,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
    badgeTextHighlight: {
        color: colors.colorPinkBadgeText,
    },
    cardBody: {
        padding: 16,
        gap: 6,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
    },
    titleColumn: {
        flex: 1,
    },
    titleProduct: {
        color: colors.colorOffWhite,
        fontSize: 18,
        fontWeight: "600",
        lineHeight: 24,
    },
    subtitleProduct: {
        color: colors.colorGoldSecondary,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
        textTransform: "uppercase",
        marginTop: 4,
    },
    priceProduct: {
        color: colors.colorAmberLight,
        fontSize: 18,
        fontWeight: "600",
        lineHeight: 24,
    },
    descriptionProduct: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        lineHeight: 18,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 8,
    },
    tagPill: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    tagText: {
        color: colors.colorWarmBeige,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.4,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    metaIcon: {
        width: 13,
        height: 13,
    },
    metaText: {
        color: colors.colorWarmBeige,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.4,
    },
    btnAction: {
        backgroundColor: colors.colorAmberPrimary,
        height: 40,
        paddingHorizontal: 16,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },
    btnCustomize: {
        backgroundColor: colors.colorSurfaceImage,
    },
    plusIcon: {
        width: 11,
        height: 11,
    },
    customizeIcon: {
        width: 14,
        height: 14,
    },
    txtBtnAction: {
        color: colors.colorAmberDarkText,
        fontSize: 14,
        fontWeight: "700",
    },
    txtBtnCustomize: {
        color: colors.colorOffWhite,
    },
})
