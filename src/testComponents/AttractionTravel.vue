<script setup lang="ts">
import AttractionTravel from '@/components/TravelComponents/AttractionTravel.vue';
</script>

<template>
  <div class="p-4">
    <AttractionTravel
      :itemId="1"
      :time="9"
      :name="'環球影城'"
      :amount="2000"
      :isBooked="true"
      :detailList="[
        { name: '哈利波特', content: '快速通關下午1:30' },
        { name: '小小兵', content: '快速通關下午2:30' },
        { name: '瑪莉歐園區', content: '快速通關3:30' },
      ]"
    />
  </div>
</template>
