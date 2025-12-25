<template>
  <ResumeEditor
    v-if="resume"
    :initial="resume"
    @apply="updateResume"
  />
  <p v-else>Резюме не найдено</p>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useResumeStore } from '@/store/resumeStore'
import ResumeEditor from '@/components/ResumeEditor.vue'

const route = useRoute()
const router = useRouter()
const store = useResumeStore()

const resume = computed(() =>
  store.resumes.find(r => r.id === Number(route.params.id))
)

function updateResume(data) {
  data.id = resume.value.id
  store.updateResume(data)
  router.push('/')
}
</script>
