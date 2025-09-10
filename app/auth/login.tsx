/* eslint-disable import/no-unresolved */
import CustomTextInput from "@/components/CustomTextInput";
import { LoginFormData } from "@/types/forms";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormData) => {
    router.replace("/(home)/pokemonList");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Controller
          control={control}
          name="email"
          rules={{
            required: "El email es requerido",
            pattern: { value: regexEmail, message: "Email invalido" },
            validate: (value: string) => {
              if (value !== "test@test.com") {
                return "El email es incorrecto";
              }
              return true;
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <CustomTextInput
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Email"
                value={value}
                autoCapitalize="none"
                errorMessage={errors.email && errors.email.message}
                keyboardType="email-address"
              />
            </View>
          )}
        />
        <Controller
          control={control}
          name="password"
          rules={{
            required: "La contraseña es requerida",
            minLength: 6,
            validate: (value: string) => {
              if (value !== "123456") {
                return "La contraseña es incorrecta";
              }
              return true;
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <CustomTextInput
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Contraseña"
                errorMessage={errors.password && errors.password.message}
                value={value}
                autoCapitalize="none"
                keyboardType="visible-password"
                secureTextEntry={true}
              />
            </View>
          )}
        />
        <TouchableOpacity
          style={[styles.button, isSubmitting && styles.buttonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text style={styles.buttonText}>
            {isSubmitting ? "Cargando..." : "Iniciar Sesión"}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const regexEmail =
  /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/;

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
