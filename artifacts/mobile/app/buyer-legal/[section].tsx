import React, { useState } from 'react';
import { Linking, Pressable, Text as NativeText, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { LocalizedText as Text } from '@/components/LocalizedText';
import { Action, Card, Screen } from '@/components/InvestorUI';
import { useColors } from '@/hooks/useColors';
import {
  buyerCompanyMetrics,
  buyerCompanyPages,
  buyerExportCategories,
  buyerLegalLanguageNotice,
  buyerLegalReviewNotice,
  type BuyerCompanyPage,
  type BuyerCompanyPageKey,
} from '@/lib/buyer-company-content';

const pageKeys = new Set(Object.keys(buyerCompanyPages));

export default function BuyerCompanyInformation() {
  const colors = useColors();
  const { section: rawSection } = useLocalSearchParams<{ section?: string | string[] }>();
  const section = Array.isArray(rawSection) ? rawSection[0] : rawSection;
  const page = section && pageKeys.has(section)
    ? buyerCompanyPages[section as BuyerCompanyPageKey] as BuyerCompanyPage
    : undefined;
  const [linkError, setLinkError] = useState('');
  const isLegalPage = section === 'privacy' || section === 'terms';

  async function openExternalLink(url: string) {
    setLinkError('');
    try {
      await Linking.openURL(url);
    } catch {
      setLinkError('Could not open the link on this device. Use the displayed email or website address.');
    }
  }

  if (!page) {
    return (
      <Screen title="Company information">
        <Card>
          <NativeText style={{ color: colors.foreground, fontSize: 14, lineHeight: 21 }}>
            This company information page is not available.
          </NativeText>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen title={page.title} subtitle={page.summary}>
      {isLegalPage ? (
        <Card testID="buyer-legal-review-notice" style={{ marginBottom: 12, backgroundColor: colors.glassTintGold }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
            <Feather name="alert-circle" size={18} color={colors.accentText} style={{ marginTop: 2 }} />
            <View style={{ flex: 1, gap: 7 }}>
              <NativeText selectable style={{ color: colors.accentText, fontSize: 12, fontWeight: '700', lineHeight: 18 }}>
                {buyerLegalReviewNotice}
              </NativeText>
              <NativeText selectable style={{ color: colors.mutedForeground, fontSize: 11, lineHeight: 17 }}>
                {buyerLegalLanguageNotice}
              </NativeText>
            </View>
          </View>
        </Card>
      ) : null}

      {section === 'about' ? (
        <View testID="buyer-company-metrics" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          {buyerCompanyMetrics.map(metric => (
            <Card key={metric.label} style={{ width: '48%', minHeight: 82, padding: 13, marginBottom: 0 }}>
              <NativeText style={{ color: colors.primary, fontSize: 23, lineHeight: 28, fontWeight: '800' }}>{metric.value}</NativeText>
              <NativeText style={{ color: colors.mutedForeground, fontSize: 11, lineHeight: 16, marginTop: 4 }}>{metric.label}</NativeText>
            </Card>
          ))}
        </View>
      ) : null}

      {page.sections.map((item, index) => (
        <React.Fragment key={item.heading}>
          <Card testID={`buyer-company-section-${index + 1}`} style={{ marginBottom: 11, padding: 16 }}>
            <NativeText style={{ color: colors.foreground, fontSize: 15, lineHeight: 21, fontWeight: '700', marginBottom: 9 }}>
              {item.heading}
            </NativeText>
            {item.paragraphs?.map((paragraph, paragraphIndex) => (
              <NativeText
                key={`${item.heading}-paragraph-${paragraphIndex}`}
                selectable
                style={{ color: colors.mutedForeground, fontSize: 13, lineHeight: 20, marginBottom: paragraphIndex === (item.paragraphs?.length ?? 0) - 1 && !item.bullets?.length ? 0 : 9 }}
              >
                {paragraph}
              </NativeText>
            ))}
            {item.bullets?.map((bullet, bulletIndex) => (
              <View key={`${item.heading}-bullet-${bulletIndex}`} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginBottom: bulletIndex === (item.bullets?.length ?? 0) - 1 ? 0 : 8 }}>
                <Feather name="check" size={14} color={colors.primary} style={{ marginTop: 3 }} />
                <NativeText selectable style={{ color: colors.mutedForeground, flex: 1, fontSize: 13, lineHeight: 20 }}>{bullet}</NativeText>
              </View>
            ))}
          </Card>
          {section === 'about' && item.heading === 'What we export' ? (
            <Card testID="buyer-export-categories" style={{ marginBottom: 11, padding: 15 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                <NativeText style={{ color: colors.foreground, fontSize: 14, lineHeight: 20, fontWeight: '700' }}>
                  12 main export categories
                </NativeText>
                <View style={{ paddingHorizontal: 9, paddingVertical: 4, borderRadius: 12, backgroundColor: colors.statusSuccessBackground }}>
                  <NativeText style={{ color: colors.statusSuccess, fontSize: 10, fontWeight: '700' }}>12 categories</NativeText>
                </View>
              </View>
              <NativeText style={{ color: colors.mutedForeground, fontSize: 11, lineHeight: 16, marginBottom: 6 }}>
                Product range and availability are confirmed for each quotation or order.
              </NativeText>
              {buyerExportCategories.map((category, categoryIndex) => (
                <View
                  key={category.title}
                  testID={`buyer-export-category-${String(categoryIndex + 1).padStart(2, '0')}`}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 11,
                    paddingVertical: 10,
                    borderTopWidth: categoryIndex === 0 ? 0 : 1,
                    borderTopColor: colors.border,
                  }}
                >
                  <View style={{ width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.secondary }}>
                    <NativeText style={{ color: colors.primary, fontSize: 12, fontWeight: '800' }}>
                      {String(categoryIndex + 1).padStart(2, '0')}
                    </NativeText>
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <NativeText style={{ color: colors.foreground, fontSize: 12, lineHeight: 17, fontWeight: '700' }}>
                      {category.title}
                    </NativeText>
                    <NativeText style={{ color: colors.mutedForeground, fontSize: 11, lineHeight: 16, marginTop: 1 }}>
                      {category.examples}
                    </NativeText>
                  </View>
                </View>
              ))}
            </Card>
          ) : null}
        </React.Fragment>
      ))}

      {section === 'about' ? (
        <Action
          title="Visit official website"
          icon="external-link"
          secondary
          testID="buyer-company-website"
          onPress={() => void openExternalLink('https://ogexports.co/about')}
        />
      ) : (
        <Action
          title="Contact OG Exports"
          icon="mail"
          secondary
          testID="buyer-legal-contact"
          onPress={() => void openExternalLink(`mailto:info@ogexports.co?subject=${encodeURIComponent(section === 'privacy' ? 'Buyer app privacy request' : 'Buyer app Terms and Conditions')}`)}
        />
      )}
      {linkError ? <Text accessibilityRole="alert" style={{ color: colors.destructive, fontSize: 12, lineHeight: 18, marginTop: 9 }}>{linkError}</Text> : null}
      <Text style={{ color: colors.mutedForeground, fontSize: 11, lineHeight: 17, marginTop: 10, marginBottom: 12 }}>
        {section === 'about'
          ? 'Company profile figures and descriptions are reported by OG Exports and may change.'
          : `Effective only when published by OG Exports. Last updated December 17, 2026.`}
      </Text>
    </Screen>
  );
}
