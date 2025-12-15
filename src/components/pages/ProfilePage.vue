<script setup>
  import { ref } from "vue";
  import SettingsSidebar from "../layout/SettingsSidebar.vue";
  import ProfileSettings from "../profile/ProfileSettings.vue";
  import StreamKeys from "../profile/StreamKeys.vue";
  import Security from "../profile/Security.vue";
  import Notifications from "../profile/Notifications.vue";
  import Developer from "../profile/Developer.vue";
  
  const activeSection = ref("profile");
  
  const sections = {
    profile: ProfileSettings,
    streams: StreamKeys,
    security: Security,
    notifications: Notifications,
    developer: Developer,
  };
  
  const setActive = (id) => {
    activeSection.value = id;
  };
  </script>
  
    <template>
      <div class="flex flex-col lg:grid lg:grid-cols-[1fr_auto] gap-6 items-start justify-center">
        <SettingsSidebar 
          :activeSection="activeSection"
          @update:activeSection="setActive"
          class="order-1 lg:order-2"
        />
        <div class="space-y-6 order-2 lg:order-1">
          <component :is="sections[activeSection]" />
        </div>
      </div>
    </template>
  
  