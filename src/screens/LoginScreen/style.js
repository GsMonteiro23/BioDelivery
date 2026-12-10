import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorBackgroundLogin,
    },
    containerLoginScreen: {
        flexGrow: 1,
        alignItems: "center",
        paddingHorizontal: 22,
        paddingTop: 20,
        paddingBottom: 32,
        gap: 14,
    },
    logoImage: {
        width: 122,
        height: 116,
        borderRadius: 61,
    },
    loginSubtitle: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        textAlign: "center",
        lineHeight: 17,
        paddingHorizontal: 14,
    },
    badgePill: {
        backgroundColor: colors.colorSurfaceElevated,
        paddingHorizontal: 18,
        paddingVertical: 4,
        borderRadius: 20,
    },
    badgeText: {
        color: colors.colorAmberLight,
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 0.4,
    },
    titleText: {
        color: colors.colorWhite,
        fontSize: 30,
        fontWeight: "700",
        textAlign: "center",
    },
    loyaltyCard: {
        width: "100%",
        backgroundColor: colors.colorSurfaceMuted,
        borderRadius: 12,
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginTop: 4,
    },
    loyaltyIconBox: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: colors.colorSurfaceImage,
        alignItems: "center",
        justifyContent: "center",
    },
    loyaltyIcon: {
        width: 20,
        height: 20,
    },
    loyaltyTexts: {
        flex: 1,
        gap: 2,
    },
    loyaltyTitle: {
        color: colors.colorOffWhite,
        fontSize: 12,
        fontWeight: "600",
    },
    loyaltyDescription: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        lineHeight: 17,
    },
    formContainer: {
        width: "100%",
        gap: 16,
        marginTop: 6,
    },
    fieldGroup: {
        gap: 6,
    },
    fieldLabel: {
        color: colors.colorWarmBeige,
        fontSize: 12,
        fontWeight: "600",
        paddingHorizontal: 4,
    },
    passwordLabelRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 4,
    },
    forgotText: {
        color: colors.colorAmberLight,
        fontSize: 12,
        fontWeight: "600",
    },
    inputBox: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 12,
        height: 48,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        gap: 12,
    },
    inputIcon: {
        width: 20,
        height: 20,
    },
    lockIcon: {
        width: 16,
        height: 20,
    },
    textInput: {
        flex: 1,
        color: colors.colorWhite,
        fontSize: 14,
        paddingVertical: 0,
    },
    eyeButton: {
        padding: 6,
    },
    eyeIcon: {
        width: 18,
        height: 13,
    },
    submitButton: {
        borderRadius: 12,
        paddingVertical: 15,
        marginTop: 4,
        shadowColor: colors.colorAmberPrimary,
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
        elevation: 6,
    },
    submitButtonText: {
        color: colors.colorAmberDeepText,
        fontSize: 17,
        fontWeight: "700",
    },
    dividerRow: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.colorSurfaceImage,
    },
    dividerBadge: {
        backgroundColor: colors.colorBackgroundDark,
        paddingHorizontal: 10,
        paddingVertical: 2,
    },
    dividerText: {
        color: colors.colorWarmGray,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
    socialContainer: {
        width: "100%",
        gap: 8,
    },
    socialButton: {
        backgroundColor: colors.colorSurfaceElevated,
        borderRadius: 12,
        paddingVertical: 13,
    },
    socialButtonText: {
        color: colors.colorOffWhite,
        fontSize: 14,
        fontWeight: "700",
    },
})
