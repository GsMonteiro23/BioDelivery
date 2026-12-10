import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorBackgroundDark,
    },
    containerHomeScreen: {
        paddingHorizontal: 16,
        paddingTop: 6,
        paddingBottom: 20,
        gap: 18,
    },
    promoBanner: {
        backgroundColor: colors.colorSurfaceBanner,
        borderRadius: 22,
        flexDirection: "row",
        overflow: "hidden",
        minHeight: 235,
    },
    promoLeft: {
        flex: 1,
        padding: 16,
        justifyContent: "space-between",
        gap: 10,
    },
    promoTopBadges: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    discountBadge: {
        backgroundColor: colors.colorCrimson,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    discountBadgeText: {
        color: colors.colorWhite,
        fontSize: 12,
        fontWeight: "600",
    },
    promoRatingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    promoStarIcon: {
        width: 13,
        height: 13,
    },
    promoRatingText: {
        color: colors.colorYellowHighlight,
        fontSize: 13,
        fontWeight: "500",
    },
    promoTitle: {
        color: colors.colorWhite,
        fontSize: 22,
        fontWeight: "700",
        lineHeight: 27,
    },
    promoDescription: {
        color: colors.colorWarmMuted,
        fontSize: 13,
        fontWeight: "300",
        lineHeight: 18,
    },
    promoButton: {
        backgroundColor: colors.colorAmberPrimary,
        borderRadius: 15,
        height: 42,
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 10,
    },
    promoButtonText: {
        color: colors.colorBlack,
        fontSize: 15,
        fontWeight: "600",
    },
    promoArrowIcon: {
        width: 18,
        height: 11,
    },
    promoImage: {
        width: 150,
        height: "100%",
        borderRadius: 20,
        opacity: 0.78,
    },
    couponCard: {
        backgroundColor: colors.colorSurfaceBanner,
        borderRadius: 15,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    couponLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        flex: 1,
    },
    couponIconBox: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: colors.colorSurfaceElevated,
        alignItems: "center",
        justifyContent: "center",
    },
    couponIcon: {
        width: 22,
        height: 22,
    },
    couponTexts: {
        flex: 1,
        gap: 2,
    },
    couponLabel: {
        color: colors.colorWarmBeige,
        fontSize: 10,
        fontWeight: "600",
    },
    couponCode: {
        color: colors.colorAmberLight,
        fontSize: 14,
        fontWeight: "700",
    },
    copyButton: {
        backgroundColor: colors.colorSurfaceButton,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 6,
    },
    copyButtonText: {
        color: colors.colorWhite,
        fontSize: 12,
        fontWeight: "600",
    },
    sectionBlock: {
        gap: 12,
    },
    sectionHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    sectionTitleLarge: {
        color: colors.colorWhite,
        fontSize: 22,
        fontWeight: "700",
    },
    sectionTitleWithIcon: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    sectionFlameIcon: {
        width: 16,
        height: 20,
    },
    sectionTitleMedium: {
        color: colors.colorWhite,
        fontSize: 19,
        fontWeight: "600",
    },
    seeAllText: {
        color: colors.colorAmberPrimary,
        fontSize: 15,
        fontWeight: "700",
    },
    sectionTagRight: {
        color: colors.colorWarmBeige,
        fontSize: 13,
        fontWeight: "500",
    },
    categoriesScroll: {
        gap: 10,
    },
    categoryPill: {
        backgroundColor: colors.colorSurfaceCard,
        borderRadius: 50,
        height: 38,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    categoryPillActive: {
        backgroundColor: colors.colorAmberPrimary,
    },
    categoryBurgerIcon: {
        width: 18,
        height: 18,
    },
    categoryBaguetteIcon: {
        width: 24,
        height: 24,
    },
    categoryText: {
        color: colors.colorWarmBeige,
        fontSize: 14,
        fontWeight: "500",
    },
    categoryTextActive: {
        color: colors.colorBlack,
    },
    highlightsRow: {
        flexDirection: "row",
        gap: 12,
    },
    reorderCard: {
        backgroundColor: colors.colorSurfaceCard,
        borderRadius: 20,
        padding: 16,
        gap: 12,
    },
    reorderTopRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    reorderThumb: {
        width: 55,
        height: 55,
        borderRadius: 10,
        backgroundColor: colors.colorWhite,
    },
    reorderInfo: {
        flex: 1,
        gap: 4,
    },
    reorderTitle: {
        color: colors.colorWhite,
        fontSize: 16,
        fontWeight: "600",
    },
    reorderSubtitle: {
        color: colors.colorWarmBeige,
        fontSize: 14,
        fontWeight: "500",
    },
    reorderPrice: {
        color: colors.colorAmberPrimary,
        fontSize: 22,
        fontWeight: "700",
        textAlign: "right",
    },
    reorderFooter: {
        backgroundColor: colors.colorSurfaceMuted,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    estimateRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    clockIcon: {
        width: 18,
        height: 18,
        marginRight: 6,
    },
    estimateLabel: {
        color: colors.colorWarmBeige,
        fontSize: 13,
        fontWeight: "600",
    },
    estimateTime: {
        color: colors.colorWhite,
        fontSize: 13,
        fontWeight: "600",
    },
    repeatButton: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    repeatButtonText: {
        color: colors.colorAmberPrimary,
        fontSize: 13,
        fontWeight: "600",
    },
})
