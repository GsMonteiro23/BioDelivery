import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    navContainer: {
        height: 76,
        backgroundColor: colors.colorSurfaceNav,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        paddingHorizontal: 8,
        borderTopWidth: 1,
        borderTopColor: colors.colorSurfaceElevated,
    },
    navItem: {
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        minWidth: 64,
        minHeight: 44,
    },
    navIcon: {
        width: 22,
        height: 22,
    },
    navIconActive: {
        tintColor: colors.colorAmberPrimary,
    },
    navLabel: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        fontWeight: "600",
    },
    navLabelActive: {
        color: colors.colorAmberPrimary,
    },
})
