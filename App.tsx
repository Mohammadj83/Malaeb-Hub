import { StatusBar } from "expo-status-bar";
import { useMemo, useState, type ReactNode } from "react";
import {
  I18nManager,
  Linking,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

type ScreenKey = "home" | "stadiums" | "ratings" | "management" | "admin";

type Stadium = {
  id: string;
  name: string;
  location: string;
  ownerName: string;
  ownerPhone: string;
  sportType: string;
  pricePerHour: number;
  rating: number;
  imagesCount: number;
  description: string;
  amenities: string[];
  googleMapsUrl: string;
};

type NavItem = {
  key: ScreenKey;
  label: string;
};

const colors = {
  bg: "#0D1412",
  bgSoft: "#13201C",
  surface: "#16201D",
  surfaceAlt: "#1D2A26",
  line: "rgba(255,255,255,0.08)",
  primary: "#B7FF4A",
  secondary: "#F4C95D",
  danger: "#FF6B6B",
  text: "#F6F7F2",
  muted: "#9FB0A7",
};

const navItems: NavItem[] = [
  { key: "home", label: "قائمة الرئيسية" },
  { key: "stadiums", label: "الملاعب" },
  { key: "ratings", label: "التقييمات" },
  { key: "management", label: "الإدارة" },
  { key: "admin", label: "المدير" },
];

const initialStadiums: Stadium[] = [
  {
    id: "1",
    name: "ملعب جرين أرينا",
    location: "الخليل - الحاووز الثاني",
    ownerName: "أحمد الجعبري",
    ownerPhone: "0599000000",
    sportType: "كرة قدم خماسية",
    pricePerHour: 48,
    rating: 4.9,
    imagesCount: 6,
    description: "ملعب مميز مع إضاءة ليلية، مواقف سيارات، وغرف تبديل، وموقع واضح على خرائط جوجل.",
    amenities: ["إضاءة", "مواقف", "غرف تبديل", "جلسات"],
    googleMapsUrl: "https://maps.google.com/?q=31.5326,35.0998",
  },
  {
    id: "2",
    name: "ملعب النخبة",
    location: "الخليل - عين سارة",
    ownerName: "محمد الرجبي",
    ownerPhone: "0599111111",
    sportType: "كرة قدم سباعية",
    pricePerHour: 42,
    rating: 4.7,
    imagesCount: 4,
    description: "ملعب واسع مناسب للمباريات الودية، مع أرضية جيدة وسهولة وصول.",
    amenities: ["إضاءة", "مواقف", "كافتيريا"],
    googleMapsUrl: "https://maps.google.com/?q=31.5280,35.1050",
  },
  {
    id: "3",
    name: "ملعب السهول",
    location: "الخليل - راس الجورة",
    ownerName: "يزن التميمي",
    ownerPhone: "0599222222",
    sportType: "كرة قدم خماسية",
    pricePerHour: 39,
    rating: 4.5,
    imagesCount: 5,
    description: "ملعب اقتصادي مناسب للحجوزات اليومية، مع غرف تبديل واتصال سريع.",
    amenities: ["غرف تبديل", "مياه", "مواقف"],
    googleMapsUrl: "https://maps.google.com/?q=31.5370,35.0912",
  },
];

const emptyForm = {
  name: "",
  location: "",
  ownerName: "",
  ownerPhone: "",
  sportType: "",
  pricePerHour: "",
  imagesCount: "",
  description: "",
  googleMapsUrl: "",
  amenities: "",
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenKey>("home");
  const [isAdmin, setIsAdmin] = useState(true);
  const [search, setSearch] = useState("");
  const [stadiums, setStadiums] = useState<Stadium[]>(initialStadiums);
  const [selectedStadiumId, setSelectedStadiumId] = useState(initialStadiums[0].id);
  const [ratingDraft, setRatingDraft] = useState(5);
  const [form, setForm] = useState(emptyForm);

  const selectedStadium = useMemo(
    () => stadiums.find((stadium) => stadium.id === selectedStadiumId) ?? stadiums[0],
    [selectedStadiumId, stadiums]
  );

  const filteredStadiums = useMemo(() => {
    const normalizedQuery = search.trim();
    if (!normalizedQuery) {
      return stadiums;
    }

    return stadiums.filter((stadium) =>
      [
        stadium.name,
        stadium.location,
        stadium.ownerPhone,
        stadium.ownerName,
        stadium.sportType,
      ].some((value) => value.includes(normalizedQuery))
    );
  }, [search, stadiums]);

  const openPhone = (phoneNumber: string) => {
    void Linking.openURL(`tel:${phoneNumber}`);
  };

  const openMap = (url: string) => {
    void Linking.openURL(url);
  };

  const addRating = () => {
    setStadiums((current) =>
      current.map((stadium) =>
        stadium.id === selectedStadium.id
          ? {
              ...stadium,
              rating: Number(((stadium.rating + ratingDraft) / 2).toFixed(1)),
            }
          : stadium
      )
    );
    setCurrentScreen("ratings");
  };

  const saveStadium = () => {
    if (!isAdmin) {
      return;
    }

    const nextStadium: Stadium = {
      id: Date.now().toString(),
      name: form.name || "ملعب جديد",
      location: form.location || "الخليل",
      ownerName: form.ownerName || "مدير الملعب",
      ownerPhone: form.ownerPhone || "0599000000",
      sportType: form.sportType || "كرة قدم",
      pricePerHour: Number(form.pricePerHour) || 0,
      rating: 0,
      imagesCount: Number(form.imagesCount) || 0,
      description: form.description || "لا يوجد وصف بعد.",
      amenities: form.amenities
        .split("،")
        .map((item) => item.trim())
        .filter(Boolean),
      googleMapsUrl: form.googleMapsUrl || "https://maps.google.com",
    };

    setStadiums((current) => [nextStadium, ...current]);
    setSelectedStadiumId(nextStadium.id);
    setForm(emptyForm);
    setCurrentScreen("stadiums");
  };

  const deleteSelectedStadium = () => {
    if (!isAdmin || stadiums.length <= 1) {
      return;
    }

    const nextStadiums = stadiums.filter((stadium) => stadium.id !== selectedStadium.id);
    setStadiums(nextStadiums);
    setSelectedStadiumId(nextStadiums[0].id);
    setCurrentScreen("stadiums");
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return (
          <>
            <SectionEyebrow>الرئيسية</SectionEyebrow>
            <Title>كل الملاعب في مكان واحد</Title>
            <Description>
              الشاشة الرئيسية تعرض جميع الملاعب مع بحث سريع وفلاتر واضحة للوصول إلى الملعب المناسب.
            </Description>

            <SearchInput
              value={search}
              onChangeText={setSearch}
              placeholder="ابحث باسم الملعب أو المنطقة أو رقم التواصل"
            />

            <Card accent>
              <Row>
                <View>
                  <SectionEyebrow>ملخص سريع</SectionEyebrow>
                  <CardTitle>{stadiums.length} ملاعب متاحة</CardTitle>
                </View>
                <PriceTag>الخليل</PriceTag>
              </Row>
              <PitchArt />
              <MetaRow values={["بحث مباشر", "فلترة ذكية", "الأعلى تقييمًا"]} />
            </Card>

            <Card>
              <Row>
                <CardTitle style={styles.smallTitle}>الفلاتر</CardTitle>
                <MutedText>تحديث فوري</MutedText>
              </Row>
              <ChipRow
                items={[
                  { label: "كرة قدم", active: true },
                  { label: "الخليل" },
                  { label: "أقل سعر" },
                  { label: "الأعلى تقييمًا" },
                ]}
              />
            </Card>

            {filteredStadiums.slice(0, 2).map((stadium) => (
              <StadiumPreviewCard
                key={stadium.id}
                stadium={stadium}
                onPress={() => {
                  setSelectedStadiumId(stadium.id);
                  setCurrentScreen("stadiums");
                }}
              />
            ))}
          </>
        );
      case "stadiums":
        return (
          <>
            <SectionEyebrow>قائمة الملاعب</SectionEyebrow>
            <Title>بحث وتصفية</Title>
            <Description>
              كل الملاعب تظهر في قائمة قابلة للبحث والفلترة حسب الاسم والموقع والسعر والتقييم.
            </Description>

            <SearchInput
              value={search}
              onChangeText={setSearch}
              placeholder="فلتر: الاسم، الموقع، السعر، التقييم، نوع الرياضة"
            />

            <Card>
              <ChipRow
                items={[
                  { label: "أقل من 50 شيكل", active: true },
                  { label: "قريب مني" },
                  { label: "مواقف" },
                  { label: "إضاءة" },
                ]}
              />
            </Card>

            {filteredStadiums.map((stadium) => (
              <Card key={stadium.id}>
                <PitchArt small />
                <Row style={styles.cardGap}>
                  <View style={styles.flexOne}>
                    <CardTitle>{stadium.name}</CardTitle>
                    <MutedText>{stadium.location}</MutedText>
                  </View>
                  <PriceTag>{formatShekel(stadium.pricePerHour)}</PriceTag>
                </Row>
                <MetaRow
                  values={[
                    `صاحب الملعب: ${stadium.ownerName}`,
                    stadium.ownerPhone,
                    `★ ${stadium.rating}`,
                  ]}
                />
                <PrimaryButton
                  label="عرض التفاصيل"
                  onPress={() => {
                    setSelectedStadiumId(stadium.id);
                    setCurrentScreen("ratings");
                  }}
                />
              </Card>
            ))}
          </>
        );
      case "ratings":
        return (
          <>
            <SectionEyebrow>تفاصيل الملعب</SectionEyebrow>
            <Title>{selectedStadium.name}</Title>
            <Description>
              صفحة كاملة تعرض الاسم والموقع والصور والتواصل والخريطة وإمكانية تقييم الملعب.
            </Description>

            <PitchArt tall />

            <View style={styles.statRow}>
              <StatCard label="التقييم" value={selectedStadium.rating.toFixed(1)} />
              <StatCard label="المسافة" value="1.2 كم" />
              <StatCard label="السعر" value={formatShekel(selectedStadium.pricePerHour)} />
            </View>

            <Card>
              <Row>
                <CardTitle style={styles.smallTitle}>بيانات الملعب</CardTitle>
                <MutedText>معلومات كاملة</MutedText>
              </Row>
              <MetaRow
                values={[
                  `الموقع: ${selectedStadium.location}`,
                  `رقم التواصل: ${selectedStadium.ownerPhone}`,
                  `صاحب الملعب: ${selectedStadium.ownerName}`,
                  selectedStadium.amenities.join("، "),
                ]}
              />
              <View style={styles.dualActions}>
                <PrimaryButton label="اتصال" onPress={() => openPhone(selectedStadium.ownerPhone)} />
                <SecondaryButton
                  label="فتح خرائط جوجل"
                  onPress={() => openMap(selectedStadium.googleMapsUrl)}
                />
              </View>
            </Card>

            <Card noPadding>
              <MapArt />
              <View style={styles.mapCopy}>
                <Description>عرض موقع الملعب مباشرة على خريطة جوجل من داخل صفحة التفاصيل.</Description>
              </View>
            </Card>

            <Card>
              <Row>
                <CardTitle style={styles.smallTitle}>التقييمات</CardTitle>
                <MutedText>إضافة تقييم متاحة</MutedText>
              </Row>
              <ChipRow
                items={[5, 4, 3, 2, 1].map((value) => ({
                  label: `★ ${value}`,
                  active: value === ratingDraft,
                  onPress: () => setRatingDraft(value),
                }))}
              />
              <PrimaryButton label="إضافة تقييم" onPress={addRating} />
            </Card>

            <Card>
              <Row>
                <CardTitle style={styles.smallTitle}>أحدث مراجعة</CardTitle>
                <PriceTag>{`★ ${selectedStadium.rating.toFixed(1)}`}</PriceTag>
              </Row>
              <Description>{selectedStadium.description}</Description>
            </Card>
          </>
        );
      case "management":
        return (
          <>
            <SectionEyebrow>الإدارة</SectionEyebrow>
            <Title>لوحة التحكم</Title>
            <Description>
              المستخدم العادي يرى البيانات فقط، بينما المدير يمكنه إضافة الملاعب وتعديلها وحذفها.
            </Description>

            <Card>
              <Row>
                <CardTitle style={styles.smallTitle}>وضع المدير</CardTitle>
                <Switch
                  value={isAdmin}
                  onValueChange={setIsAdmin}
                  thumbColor={isAdmin ? colors.primary : "#d9d9d9"}
                  trackColor={{ false: "#55615c", true: "#365021" }}
                />
              </Row>
              <Description>
                {isAdmin
                  ? "صلاحيات الإدارة مفعلة. يمكنك الانتقال لشاشة المدير لإضافة أو حذف الملاعب."
                  : "صلاحيات الإدارة غير مفعلة. ستبقى عمليات الإضافة والحذف والتعديل مخفية وظيفيًا."}
              </Description>
            </Card>

            <Card>
              <CardTitle style={styles.smallTitle}>إحصاءات سريعة</CardTitle>
              <View style={styles.statRow}>
                <StatCard label="عدد الملاعب" value={String(stadiums.length)} />
                <StatCard label="أعلى تقييم" value={String(Math.max(...stadiums.map((item) => item.rating)).toFixed(1))} />
                <StatCard label="العملة" value="شيكل" />
              </View>
            </Card>

            <Card>
              <CardTitle style={styles.smallTitle}>الملعب المحدد</CardTitle>
              <MetaRow
                values={[
                  selectedStadium.name,
                  selectedStadium.location,
                  `السعر: ${formatShekel(selectedStadium.pricePerHour)} / الساعة`,
                ]}
              />
              <PrimaryButton label="فتح شاشة المدير" onPress={() => setCurrentScreen("admin")} />
            </Card>
          </>
        );
      case "admin":
        return (
          <>
            <SectionEyebrow>لوحة المدير</SectionEyebrow>
            <Title>إضافة ملعب جديد</Title>
            <Description>
              هذه الشاشة مخصصة لمدير التطبيق فقط، ومن خلالها يمكن إضافة ملعب أو تعديل بياناته أو حذفه.
            </Description>

            <AdminField
              label="اسم الملعب"
              value={form.name}
              onChangeText={(value) => setForm((current) => ({ ...current, name: value }))}
            />
            <AdminField
              label="نوع الرياضة"
              value={form.sportType}
              onChangeText={(value) => setForm((current) => ({ ...current, sportType: value }))}
            />
            <AdminField
              label="الموقع"
              value={form.location}
              onChangeText={(value) => setForm((current) => ({ ...current, location: value }))}
            />
            <AdminField
              label="رابط خرائط جوجل"
              value={form.googleMapsUrl}
              onChangeText={(value) => setForm((current) => ({ ...current, googleMapsUrl: value }))}
            />
            <AdminField
              label="اسم صاحب الملعب"
              value={form.ownerName}
              onChangeText={(value) => setForm((current) => ({ ...current, ownerName: value }))}
            />
            <AdminField
              label="رقم صاحب الملعب"
              value={form.ownerPhone}
              keyboardType="phone-pad"
              onChangeText={(value) => setForm((current) => ({ ...current, ownerPhone: value }))}
            />
            <AdminField
              label="السعر بالشيكل / الساعة"
              value={form.pricePerHour}
              keyboardType="numeric"
              onChangeText={(value) => setForm((current) => ({ ...current, pricePerHour: value }))}
            />
            <AdminField
              label="عدد الصور"
              value={form.imagesCount}
              keyboardType="numeric"
              onChangeText={(value) => setForm((current) => ({ ...current, imagesCount: value }))}
            />
            <AdminField
              label="تفاصيل إضافية"
              value={form.amenities}
              onChangeText={(value) => setForm((current) => ({ ...current, amenities: value }))}
              placeholder="إضاءة، مواقف، غرف تبديل"
            />
            <AdminField
              label="وصف الملعب"
              value={form.description}
              onChangeText={(value) => setForm((current) => ({ ...current, description: value }))}
              multiline
            />

            <View style={styles.dualActions}>
              <PrimaryButton label="حفظ الإضافة" onPress={saveStadium} disabled={!isAdmin} />
              <SecondaryButton
                label="تحميل بيانات المحدد"
                onPress={() =>
                  setForm({
                    name: selectedStadium.name,
                    location: selectedStadium.location,
                    ownerName: selectedStadium.ownerName,
                    ownerPhone: selectedStadium.ownerPhone,
                    sportType: selectedStadium.sportType,
                    pricePerHour: String(selectedStadium.pricePerHour),
                    imagesCount: String(selectedStadium.imagesCount),
                    description: selectedStadium.description,
                    googleMapsUrl: selectedStadium.googleMapsUrl,
                    amenities: selectedStadium.amenities.join("، "),
                  })
                }
              />
            </View>
            <DangerButton label="حذف الملعب المحدد" onPress={deleteSelectedStadium} disabled={!isAdmin} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.root}>
        <View style={styles.phoneFrame}>
          <View style={styles.phoneNotch} />
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {renderScreen()}
          </ScrollView>
          <BottomNav currentScreen={currentScreen} onChange={setCurrentScreen} />
        </View>
      </View>
    </SafeAreaView>
  );
}

function BottomNav({
  currentScreen,
  onChange,
}: {
  currentScreen: ScreenKey;
  onChange: (screen: ScreenKey) => void;
}) {
  return (
    <View style={styles.nav}>
      {navItems.map((item) => (
        <Pressable key={item.key} onPress={() => onChange(item.key)} style={styles.navItem}>
          <Text style={[styles.navText, currentScreen === item.key && styles.navTextActive]}>
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function SectionEyebrow({ children }: { children: string }) {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

function Title({ children }: { children: string }) {
  return <Text style={styles.title}>{children}</Text>;
}

function Description({ children }: { children: string }) {
  return <Text style={styles.description}>{children}</Text>;
}

function Card({
  children,
  accent,
  noPadding,
}: {
  children: ReactNode;
  accent?: boolean;
  noPadding?: boolean;
}) {
  return <View style={[styles.card, accent && styles.cardAccent, noPadding && styles.noPadding]}>{children}</View>;
}

function CardTitle({ children, style }: { children: string; style?: object }) {
  return <Text style={[styles.cardTitle, style]}>{children}</Text>;
}

function Row({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

function MutedText({ children }: { children: string }) {
  return <Text style={styles.mutedText}>{children}</Text>;
}

function PriceTag({ children }: { children: string }) {
  return <Text style={styles.price}>{children}</Text>;
}

function SearchInput({
  value,
  onChangeText,
  placeholder,
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
}) {
  return (
    <TextInput
      style={styles.searchInput}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      textAlign="right"
    />
  );
}

function ChipRow({
  items,
}: {
  items: Array<{ label: string; active?: boolean; onPress?: () => void }>;
}) {
  return (
    <View style={styles.chipRow}>
      {items.map((item) => (
        <Pressable
          key={item.label}
          style={[styles.chip, item.active && styles.chipActive]}
          onPress={item.onPress}
        >
          <Text style={[styles.chipText, item.active && styles.chipTextActive]}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function PitchArt({ small, tall }: { small?: boolean; tall?: boolean }) {
  return (
    <View style={[styles.pitch, small && styles.pitchSmall, tall && styles.pitchTall]}>
      <View style={styles.pitchInner}>
        <View style={styles.centerCircle} />
      </View>
    </View>
  );
}

function MapArt() {
  return (
    <View style={styles.mapVisual}>
      <View style={styles.mapPin} />
    </View>
  );
}

function MetaRow({ values }: { values: string[] }) {
  return (
    <View style={styles.metaRow}>
      {values.map((value) => (
        <Text key={value} style={styles.metaText}>
          {value}
        </Text>
      ))}
    </View>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.mutedText}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function StadiumPreviewCard({
  stadium,
  onPress,
}: {
  stadium: Stadium;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <Card>
        <Row>
          <View style={styles.flexOne}>
            <CardTitle>{stadium.name}</CardTitle>
            <MutedText>{stadium.location}</MutedText>
          </View>
          <PriceTag>{`★ ${stadium.rating}`}</PriceTag>
        </Row>
        <MetaRow
          values={[
            `${formatShekel(stadium.pricePerHour)} / الساعة`,
            `صاحب الملعب: ${stadium.ownerName}`,
            `${stadium.imagesCount} صور`,
          ]}
        />
      </Card>
    </Pressable>
  );
}

function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, styles.primaryButton, disabled && styles.disabledButton]}
    >
      <Text style={[styles.buttonText, styles.primaryButtonText]}>{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, styles.secondaryButton, disabled && styles.disabledButton]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

function DangerButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, styles.dangerButton, disabled && styles.disabledButton]}
    >
      <Text style={[styles.buttonText, styles.dangerButtonText]}>{label}</Text>
    </Pressable>
  );
}

function AdminField({
  label,
  value,
  onChangeText,
  keyboardType,
  multiline,
  placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "numeric" | "phone-pad";
  multiline?: boolean;
  placeholder?: string;
}) {
  return (
    <View style={styles.adminField}>
      <Text style={styles.adminLabel}>{label}</Text>
      <TextInput
        style={[styles.adminInput, multiline && styles.adminInputMultiline]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType ?? "default"}
        multiline={multiline}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        textAlign="right"
      />
    </View>
  );
}

function formatShekel(value: number) {
  return `${value} شيكل`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: Platform.OS === "android" ? NativeStatusBar.currentHeight : 0,
  },
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 16,
    justifyContent: "center",
  },
  phoneFrame: {
    flex: 1,
    backgroundColor: "#101815",
    borderRadius: 34,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
  },
  phoneNotch: {
    alignSelf: "center",
    width: 124,
    height: 26,
    backgroundColor: "#050806",
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 110,
    gap: 16,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 33,
    lineHeight: 38,
    fontWeight: "800",
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
  },
  searchInput: {
    marginTop: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "rgba(255,255,255,0.05)",
    color: colors.text,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 14,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    padding: 16,
  },
  cardAccent: {
    backgroundColor: colors.surfaceAlt,
  },
  noPadding: {
    padding: 0,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
  },
  smallTitle: {
    fontSize: 18,
  },
  mutedText: {
    color: colors.muted,
    fontSize: 13,
  },
  price: {
    color: colors.secondary,
    fontWeight: "800",
    fontSize: 15,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.text,
    fontSize: 13,
  },
  chipTextActive: {
    color: "#11210F",
    fontWeight: "800",
  },
  pitch: {
    height: 180,
    marginTop: 16,
    backgroundColor: "#18422A",
    borderRadius: 18,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  pitchSmall: {
    height: 148,
    marginTop: 0,
    marginBottom: 14,
  },
  pitchTall: {
    height: 210,
    marginTop: 16,
  },
  pitchInner: {
    width: "88%",
    height: "82%",
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.16)",
    justifyContent: "center",
    alignItems: "center",
  },
  centerCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.16)",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 8,
  },
  metaText: {
    color: colors.muted,
    fontSize: 13,
  },
  button: {
    minHeight: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    paddingHorizontal: 14,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  primaryButtonText: {
    color: "#11210F",
  },
  secondaryButton: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.line,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  dangerButtonText: {
    color: "#FFFFFF",
  },
  disabledButton: {
    opacity: 0.45,
  },
  buttonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
  },
  statRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  statCard: {
    flex: 1,
    minHeight: 88,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    padding: 12,
  },
  statValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 8,
  },
  dualActions: {
    flexDirection: "row",
    gap: 10,
  },
  mapVisual: {
    height: 150,
    backgroundColor: "#22352D",
    justifyContent: "center",
    alignItems: "center",
  },
  mapPin: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.danger,
    shadowColor: colors.danger,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  mapCopy: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  adminField: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    padding: 12,
  },
  adminLabel: {
    color: colors.muted,
    fontSize: 13,
    marginBottom: 8,
  },
  adminInput: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: colors.surfaceAlt,
    color: colors.text,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  adminInputMultiline: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  nav: {
    position: "absolute",
    right: 18,
    left: 18,
    bottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "rgba(20,29,26,0.96)",
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
  },
  navText: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
  },
  navTextActive: {
    color: colors.primary,
    fontWeight: "800",
  },
  cardGap: {
    marginTop: 2,
  },
  flexOne: {
    flex: 1,
  },
});
