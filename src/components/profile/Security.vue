<script setup>
  import { reactive } from "vue";
  import InputField from "../ui/InputField.vue";
  import Button from "../ui/Button.vue";
  import { useUIStore } from "../../store/ui";
  
  const ui = useUIStore();
  const securityForm = reactive({
    login: "",
    password: "",
    otp: "",
  });
  
  const activeSessions = [
    { browser: "Safari", os: "macOS", time: "сейчас" },
    { browser: "Chrome", os: "Windows", time: "12 часов назад" },
  ];
  
  const saveLogin = () => {
    ui.pushToast({ message: "Логин обновлён", type: "success" });
    securityForm.login = "";
  };
  
  const savePassword = () => {
    ui.pushToast({ message: "Пароль обновлён", type: "success" });
    securityForm.password = "";
  };
  
  const enableOTP = () => {
    ui.pushToast({ message: "2FA включена", type: "success" });
    securityForm.otp = "";
  };
  </script>
  
  <template>
    <section class="rounded-[28px] border border-white/5 bg-white/5 p-6 space-y-6">
      <header>
        <h3 class="text-lg font-semibold">Безопасность</h3>
        <p class="text-sm text-white/60">Настройки безопасности аккаунта</p>
      </header>
      
      <div class="space-y-4">
        <div>
          <h4 class="text-md font-semibold mb-2">Логин</h4>
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField
                label="Новый логин"
                v-model="securityForm.login"
                placeholder="Введите новый логин"
              />
            </div>
            <Button @click="saveLogin">Сменить логин</Button>
          </div>
        </div>
        
        <div>
          <h4 class="text-md font-semibold mb-2">Пароль</h4>
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField
                label="Новый пароль"
                v-model="securityForm.password"
                type="password"
                placeholder="••••••••"
              />
            </div>
            <Button @click="savePassword">Сменить пароль</Button>
          </div>
        </div>
        
        <div>
          <h4 class="text-md font-semibold mb-2">Активные сессии</h4>
          <div class="rounded-2xl bg-black/30 p-4 space-y-2">
            <div
              v-for="(session, index) in activeSessions"
              :key="index"
              class="flex items-center justify-between text-sm text-white/70"
            >
              <span>{{ session.browser }} · {{ session.os }} · {{ session.time }}</span>
              <Button variant="danger" @click="() => ui.pushToast({ message: 'Сессия удалена', type: 'info' })">Удалить</Button>
            </div>
          </div>
        </div>
        
        <div>
          <h4 class="text-md font-semibold mb-2">Код 2FA</h4>
          <p class="text-sm text-white/60 mb-2">Включение через SMS, email или приложение</p>
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField 
                label="Код 2FA" 
                v-model="securityForm.otp" 
                placeholder="123456" 
              />
            </div>
            <Button @click="enableOTP">Активировать двухфакторную</Button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  