/* eslint-disable import/no-unresolved */
import { Dispatch } from "react";
import {
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TextInput,
  TextInputFocusEventData,
  View,
} from "react-native";

export default function CustomTextInput({
  value,
  placeholder,
  onChangeText,
  onBlur,
  errorMessage,
  autoCapitalize,
  keyboardType,
  secureTextEntry,
}: {
  value: string;
  placeholder: string;
  onChangeText: Dispatch<React.SetStateAction<string>>;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  errorMessage?: string | null;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
}) {
  const hasError = Boolean(errorMessage && errorMessage.length > 0);
  return (
    <View style={customStyle.container}>
      <TextInput
        style={[customStyle.input, hasError && customStyle.inputError]}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        onBlur={onBlur}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        placeholderTextColor="#8E8E93"
      />
      {hasError ? (
        <Text style={customStyle.errorText}>{errorMessage}</Text>
      ) : null}
    </View>
  );
}

const customStyle = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  fieldContainer: {
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#FF3B30",
  },
  errorText: {
    color: "#FF3B30",
    fontSize: 12,
    marginTop: 5,
  },
});
