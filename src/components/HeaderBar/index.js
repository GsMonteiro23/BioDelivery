import { Image, Pressable, Text, TextInput, View } from "react-native"
import { styles } from "./style"
import pinIcon from "../../assets/images/icon_pin_menu.png"
import chevronDownIcon from "../../assets/images/icon_chevron_down.png"
import bagHeaderIcon from "../../assets/images/icon_bag_header.png"
import flameHeaderIcon from "../../assets/images/icon_flame_header.png"
import searchMenuIcon from "../../assets/images/icon_search_menu.png"
import filterMenuIcon from "../../assets/images/icon_filter_menu.png"
import { colors } from "../../themes/colors"

export const HeaderBar = ({
    address = "Av. Paulista, 1000 - Apto 42",
    searchValue = "",
    onChangeSearch,
    onPressBag,
    onPressProfile,
    onPressFilter,
    showAvatar = true,
}) => {
    return (
        <View style={styles.containerHeader}>
            <View style={styles.topRow}>
                <Pressable style={styles.addressContainer}>
                    <Image source={pinIcon} style={styles.pinIcon} resizeMode="contain" />
                    <View style={styles.addressTexts}>
                        <View style={styles.deliverLabelRow}>
                            <Text style={styles.deliverLabel}>ENTREGAR EM</Text>
                            <Image source={chevronDownIcon} style={styles.chevronIcon} resizeMode="contain" />
                        </View>
                        <Text style={styles.addressText} numberOfLines={1}>{address}</Text>
                    </View>
                </Pressable>

                <View style={styles.actionsRow}>
                    <Pressable style={styles.bagButton} onPress={onPressBag}>
                        <Image source={bagHeaderIcon} style={styles.bagIcon} resizeMode="contain" />
                        <View style={styles.bagBadgeDot} />
                    </Pressable>

                    {showAvatar ? (
                        <Pressable style={styles.avatarCircle} onPress={onPressProfile} />
                    ) : null}
                </View>
            </View>

            <View style={styles.statusRow}>
                <View style={styles.openStatusRow}>
                    <View style={styles.greenDot} />
                    <Text style={styles.openText}>Aberto agora </Text>
                    <Text style={styles.hoursText}>(18h - 23h30)</Text>
                </View>

                <View style={styles.brandRow}>
                    <Image source={flameHeaderIcon} style={styles.flameIcon} resizeMode="contain" />
                    <Text style={styles.brandText}>BAR &amp; LANCHONETE MANEL</Text>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <Image source={searchMenuIcon} style={styles.searchIcon} resizeMode="contain" />
                <TextInput
                    style={styles.searchInput}
                    value={searchValue}
                    onChangeText={onChangeSearch}
                    placeholder="Buscar burgers, porções, chopp artesanal..."
                    placeholderTextColor={colors.colorSearchPlaceholder}
                />
                <Pressable style={styles.filterButton} onPress={onPressFilter}>
                    <Image source={filterMenuIcon} style={styles.filterIcon} resizeMode="contain" />
                </Pressable>
            </View>
        </View>
    )
}
