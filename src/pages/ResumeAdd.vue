<template>
  <ResumeEditor @apply="saveResume" />
</template>

<script setup>
import ResumeEditor from '@/components/ResumeEditor.vue'
import { useResumeStore } from '@/store/resumeStore'
import { useRouter } from 'vue-router'

const store = useResumeStore()
const router = useRouter()

function saveResume(resume) {
  store.addResume(resume)
  router.push('/')
}
</script>
