<script setup lang="ts">
import showMessageBox from '@/composable/showMessageBox';
import { onMounted, ref, useTemplateRef } from 'vue';
import { GoogleMap, AdvancedMarker } from 'vue3-google-map';

const emit = defineEmits<{
  ready: [googleMap: InstanceType<typeof GoogleMap>];
}>();

// TODO 之後修改，以東京都為中心 Taipei 101
const center = { lat: 25.033976, lng: 121.564421 };
const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY1;
const mapId = 'MY_TRAVEL_MAP';
const markerPosition = ref<{ lat: any, lng: any }>();
const googleMapRef = useTemplateRef<InstanceType<typeof GoogleMap>>('googleMapRef');

// TODO後須修改params
async function handleMapClick (event: {
  latLng: {
    lat: () => any;
    lng: () => any;
  },
  placeId: string;
}) {
  if (event.placeId) {
    event.stop();

    const { Place } = await google.maps.importLibrary('places');

    const place = new Place({ id: event.placeId });

    await place.fetchFields({ fields: ['displayName'] });

    searchPosition.value = place.displayName || '';
  }

  const lat = event.latLng.lat();
  const lng = event.latLng.lng();

  markerPosition.value = { lat, lng };
}

onMounted(() => {
  emit('ready', googleMapRef.value!);
});

// TODO 改成composable
function changeMarkerPosition (position: { lat: number, lng: number }) {
  markerPosition.value = { ...position };
  googleMapRef.value.map.panTo({ ...position });
  googleMapRef.value.map.setZoom(17);
}

defineExpose({
  googleMapRef,
  changeMarkerPosition,
});

onMounted(() => {
  if (!apiKey) {
    showMessageBox({
      title: 'Oops出現錯誤',
      content: 'Google Maps APIKEY 錯誤',
      cancelButtonVisible: false,
    });
  }
});

</script>

<template>
  <div
    class="
      relative
      w-screen h-screen
      overflow-hidden
    "
  >
    <GoogleMap
      ref="googleMapRef"
      :api-key="apiKey"
      :map-id="mapId"
      class="
        absolute t-0 l-0
        w-full h-full
      "
      :center="center"
      :disableDefaultUi="true"
      :gestureHandling="'greedy'"
      :zoom="15"
      @click="handleMapClick"
    >
      <AdvancedMarker :options="{ position: markerPosition }" />
    </GoogleMap>
  </div>
</template>
