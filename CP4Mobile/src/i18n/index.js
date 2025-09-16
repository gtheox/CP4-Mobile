// src/i18n/index.js
import * as Localization from "expo-localization";
import { I18n } from "i18n-js";

// Cria instância do i18n
const i18n = new I18n();

// Traduções
i18n.translations = {
  en: {
    login: "Login",
    register: "Register",
    email: "Email",
    password: "Password",
    enter: "Enter",
    logout: "Logout",
    tasks: "Tasks",
    settings: "Settings",
    profile: "Profile",
    theme: "Theme",
    language: "Language",
  },
  pt: {
    login: "Entrar",
    register: "Cadastrar",
    email: "E-mail",
    password: "Senha",
    enter: "Acessar",
    logout: "Sair",
    tasks: "Tarefas",
    settings: "Configurações",
    profile: "Perfil",
    theme: "Tema",
    language: "Idioma",
  },
};

// Define o idioma do app
// Se não encontrar, usa "en" como fallback
i18n.locale = Localization.locale ? Localization.locale.split("-")[0] : "en";

// Habilita fallback (se não encontrar a chave no idioma atual, usa inglês)
i18n.enableFallback = true;

export default i18n;
