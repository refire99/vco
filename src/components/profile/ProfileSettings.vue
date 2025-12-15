<script setup>
  import { reactive } from "vue";
  import AvatarCropper from "../ui/AvatarCropper.vue";
  import InputField from "../ui/InputField.vue";
  import Button from "../ui/Button.vue";
  import { useUIStore } from "../../store/ui";
  
  const ui = useUIStore();
  const profile = reactive({
    avatar: null,
    username: "Стример",
    email: "streamer@example.com",
    phone: "",
    bio: "Привет! Здесь будет описание.",
    telegram: "",
    youtube: "",
    tiktok: "",
  });
  
  const saveField = (field) => {
    ui.pushToast({ message: `Сохранили ${field}`, type: "success" });
  };
  </script>
  
  <template>
    <section class="rounded-[28px] border border-white/5 bg-white/5 p-6 space-y-6">
      <header>
        <h3 class="text-lg font-semibold">Профиль</h3>
        <p class="text-sm text-white/60">Основные данные профиля</p>
      </header>
      
      <div class="space-y-4">
        <div class="flex items-center gap-6">
          <AvatarCropper v-model="profile.avatar" />
        </div>
        
        <div class="space-y-4">
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="Имя пользователя" v-model="profile.username" />
            </div>
            <Button @click="saveField('username')">Сохранить</Button>
          </div>
          
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="Почта" v-model="profile.email" type="email" />
            </div>
            <Button @click="saveField('email')">Сохранить</Button>
          </div>
          
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="Номер телефона" v-model="profile.phone" type="tel" />
            </div>
            <Button @click="saveField('phone')">Сохранить</Button>
          </div>
          
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="Биография" v-model="profile.bio" type="textarea" />
            </div>
            <Button @click="saveField('bio')">Сохранить</Button>
          </div>
        </div>
      </div>
      
      <div class="pt-4 border-t border-white/10">
        <h4 class="text-md font-semibold mb-4">Социальные сети</h4>
        <div class="space-y-4">
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="Telegram" v-model="profile.telegram" />
            </div>
            <Button @click="saveField('telegram')">Сохранить</Button>
          </div>
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="YouTube" v-model="profile.youtube" />
            </div>
            <Button @click="saveField('youtube')">Сохранить</Button>
          </div>
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <InputField label="TikTok" v-model="profile.tiktok" />
            </div>
            <Button @click="saveField('tiktok')">Сохранить</Button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  