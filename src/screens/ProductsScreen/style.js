import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorBackgroundDark,
    },
    filterBarContainer: {
        backgroundColor: colors.colorBackgroundDark,
        paddingVertical: 8,
    },
    filterBarScroll: {
        paddingHorizontal: 16,
        gap: 8,
        alignItems: "center",
    },
    filterPill: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 999,
        paddingHorizontal: 16,
        paddingVertical: 6,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    filterPillActive: {
        backgroundColor: colors.colorAmberPrimary,
    },
    filterUtensilsIcon: {
        width: 13,
        height: 13,
    },
    filterPillText: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        fontWeight: "600",
    },
    filterPillTextActive: {
        color: colors.colorAmberDarkText,
        fontSize: 13,
        fontWeight: "700",
    },
    containerProductsScreen: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 20,
        gap: 20,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    sectionHeaderLeft: {
        flex: 1,
        gap: 2,
    },
    sectionTitle: {
        color: colors.colorOffWhite,
        fontSize: 18,
        fontWeight: "600",
    },
    sectionSubtitle: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        lineHeight: 18,
    },
    ratingBadge: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 5,
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    ratingBadgeIcon: {
        width: 13,
        height: 13,
    },
    ratingBadgeText: {
        color: colors.colorAmberLight,
        fontSize: 10,
        fontWeight: "700",
        lineHeight: 13,
    },
    productsList: {
        gap: 16,
    },
})
