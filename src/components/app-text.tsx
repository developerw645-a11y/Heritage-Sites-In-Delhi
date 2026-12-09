import {
  StyleSheet,
  Text as NativeText,
  type TextProps,
  type TextStyle,
} from "react-native";
import { typography } from "@/theme/tokens";

export function AppText({ style, ...props }: TextProps) {
  const resolvedStyle = StyleSheet.flatten(style);
  const fontFamily =
    resolvedStyle?.fontFamily ?? fontFamilyForWeight(resolvedStyle?.fontWeight);

  return <NativeText {...props} style={[{ fontFamily }, style]} />;
}

function fontFamilyForWeight(weight: TextStyle["fontWeight"]) {
  if (weight === "500") return typography.bodyMedium;
  if (weight === "600") return typography.bodySemibold;
  if (
    weight === "700" ||
    weight === "800" ||
    weight === "900" ||
    weight === "bold"
  ) {
    return typography.bodyBold;
  }
  return typography.body;
}
