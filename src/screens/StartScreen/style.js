import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorBackgroundWarm,
    },
    bottomBackdrop: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: "42%",
        backgroundColor: colors.colorBlack,
    },
    containerStartScreen: {
        flexGrow: 1,
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 24,
        gap: 16,
    },
    topBadge: {
        backgroundColor: colors.colorSurfaceElevated,
        paddingHorizontal: 24,
        paddingVertical: 6,
        borderRadius: 50,
    },
    topBadgeText: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        fontWeight: "500",
        letterSpacing: 0.4,
    },
    logoImage: {
        width: 147,
        height: 140,
        borderRadius: 74,
    },
    heroCard: {
        width: "100%",
        height: 320,
        borderRadius: 30,
        overflow: "hidden",
        backgroundColor: colors.colorBlack,
        justifyContent: "flex-end",
        padding: 16,
    },
    heroImage: {
        ...StyleSheet.absoluteFillObject,
        width: "100%",
        height: "100%",
        opacity: 0.5,
    },
    ratingBar: {
        backgroundColor: colors.colorSurfacePill,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    ratingLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    starIcon: {
        width: 14,
        height: 12,
    },
    ratingScore: {
        color: colors.colorWhite,
        fontSize: 13,
        fontWeight: "600",
    },
    ratingCount: {
        color: colors.colorWarmTaupe,
        fontSize: 13,
    },
    ratingRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    stopwatchBox: {
        width: 14,
        height: 15,
        alignItems: "center",
        justifyContent: "center",
    },
    stopwatchTop: {
        width: 8,
        height: 6,
        marginBottom: -2,
    },
    stopwatchBody: {
        width: 11,
        height: 11,
    },
    deliveryTime: {
        color: colors.colorYellowHighlight,
        fontSize: 13,
        fontWeight: "500",
    },
    headlineContainer: {
        alignItems: "center",
        gap: 2,
    },
    headlineWhite: {
        color: colors.colorWhite,
        fontSize: 30,
        fontWeight: "600",
        textAlign: "center",
    },
    headlineAmber: {
        color: colors.colorAmberPrimary,
        fontSize: 30,
        fontWeight: "600",
        textAlign: "center",
    },
    subtitleText: {
        color: colors.colorWarmSand,
        fontSize: 14,
        fontWeight: "600",
        textAlign: "center",
        lineHeight: 20,
        marginTop: 6,
    },
    featuresRow: {
        flexDirection: "row",
        gap: 12,
        width: "100%",
    },
    featureCard: {
        flex: 1,
        backgroundColor: colors.colorSurfaceCard,
        borderRadius: 15,
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    featureIconBox: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: colors.colorSurfaceElevated,
        alignItems: "center",
        justifyContent: "center",
    },
    featureIcon: {
        width: 22,
        height: 22,
    },
    featureTexts: {
        flex: 1,
        gap: 2,
    },
    featureTitle: {
        color: colors.colorWhite,
        fontSize: 14,
        fontWeight: "600",
    },
    featureSubtitle: {
        color: colors.colorWarmTaupe,
        fontSize: 12,
        fontWeight: "500",
    },
    actionsContainer: {
        width: "100%",
        gap: 12,
        alignItems: "center",
    },
    btnPrimaryLarge: {
        height: 66,
        borderRadius: 15,
    },
    txtBtnPrimaryLarge: {
        fontSize: 19,
        fontWeight: "500",
    },
    btnSecondaryLarge: {
        height: 66,
        borderRadius: 15,
    },
    visitorButton: {
        paddingVertical: 8,
    },
    visitorText: {
        color: colors.colorVisitorText,
        fontSize: 13,
        textDecorationLine: "underline",
    },
})
