import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    containerHeader: {
        backgroundColor: colors.colorBackgroundDark,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 10,
        gap: 12,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    addressContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        flex: 1,
        paddingRight: 8,
    },
    pinIcon: {
        width: 14,
        height: 18,
    },
    addressTexts: {
        flex: 1,
    },
    deliverLabelRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    deliverLabel: {
        color: colors.colorWarmBeige,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
    chevronIcon: {
        width: 8,
        height: 5,
    },
    addressText: {
        color: colors.colorWhite,
        fontSize: 15,
        fontWeight: "600",
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    bagButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.colorSurfaceCard,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    bagIcon: {
        width: 16,
        height: 20,
    },
    bagBadgeDot: {
        position: "absolute",
        top: 6,
        right: 6,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.colorCrimson,
        borderWidth: 2,
        borderColor: colors.colorBackgroundDark,
    },
    avatarCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.colorSurfaceCard,
    },
    statusRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    openStatusRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    greenDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.colorEmerald,
        marginRight: 5,
    },
    openText: {
        color: colors.colorEmeraldLight,
        fontSize: 12,
        fontWeight: "600",
    },
    hoursText: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        fontWeight: "600",
    },
    brandRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    flameIcon: {
        width: 10,
        height: 12,
    },
    brandText: {
        color: colors.colorAmberPrimary,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.4,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 12,
        height: 46,
        paddingHorizontal: 14,
        gap: 10,
    },
    searchIcon: {
        width: 16,
        height: 16,
    },
    searchInput: {
        flex: 1,
        color: colors.colorWhite,
        fontSize: 13,
        paddingVertical: 0,
    },
    filterButton: {
        padding: 4,
    },
    filterIcon: {
        width: 16,
        height: 16,
    },
})
