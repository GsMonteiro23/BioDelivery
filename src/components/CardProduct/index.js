import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"
import plusDarkIcon from "../../assets/images/icon_plus_dark.png"
import slidersWhiteIcon from "../../assets/images/icon_sliders_white.png"

export const CardProduct = ({
    image,
    badgeText,
    badgeIcon,
    badgeVariant = "dark",
    badgeTextColor,
    title,
    subtitle,
    price,
    description,
    metaIcon,
    metaText,
    tagText,
    isCustomize = false,
    onPressAction,
}) => {
    const isHighlightBadge = badgeVariant === "highlight"

    return (
        <View style={styles.cardContainer}>
            <View style={styles.imageWrapper}>
                <Image source={image} style={styles.imgProduct} resizeMode="cover" />
                <View style={styles.imageBottomFade} />

                {badgeText ? (
                    <View style={[styles.badgePill, isHighlightBadge && styles.badgePillHighlight]}>
                        {badgeIcon ? (
                            <Image source={badgeIcon} style={styles.badgeIcon} resizeMode="contain" />
                        ) : null}
                        <Text
                            style={[
                                styles.badgeText,
                                isHighlightBadge && styles.badgeTextHighlight,
                                badgeTextColor ? { color: badgeTextColor } : null,
                            ]}
                        >
                            {badgeText}
                        </Text>
                    </View>
                ) : null}
            </View>

            <View style={styles.cardBody}>
                <View style={styles.headerRow}>
                    <View style={styles.titleColumn}>
                        <Text style={styles.titleProduct}>{title}</Text>
                        {subtitle ? <Text style={styles.subtitleProduct}>{subtitle}</Text> : null}
                    </View>
                    <Text style={styles.priceProduct}>{price}</Text>
                </View>

                <Text style={styles.descriptionProduct} numberOfLines={2}>
                    {description}
                </Text>

                <View style={styles.footerRow}>
                    {tagText ? (
                        <View style={styles.tagPill}>
                            <Text style={styles.tagText}>{tagText}</Text>
                        </View>
                    ) : (
                        <View style={styles.metaRow}>
                            {metaIcon ? (
                                <Image source={metaIcon} style={styles.metaIcon} resizeMode="contain" />
                            ) : null}
                            <Text style={styles.metaText}>{metaText}</Text>
                        </View>
                    )}

                    <Pressable
                        style={[styles.btnAction, isCustomize && styles.btnCustomize]}
                        onPress={onPressAction}
                    >
                        <Image
                            source={isCustomize ? slidersWhiteIcon : plusDarkIcon}
                            style={isCustomize ? styles.customizeIcon : styles.plusIcon}
                            resizeMode="contain"
                        />
                        <Text style={[styles.txtBtnAction, isCustomize && styles.txtBtnCustomize]}>
                            {isCustomize ? "Personalizar" : "Adicionar"}
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}
