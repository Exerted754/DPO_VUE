<template>
  <div class="resume-wrapper">
    <h2>Форма резюме</h2>

    <div class="resume-content">
      <ResumeForm
        v-model="resume"
        @apply="apply"
      />

      <ResumePreview :resume="resume" />
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import ResumeForm from './ResumeForm.vue'
import ResumePreview from './ResumePreview.vue'

const props = defineProps({
  initial: Object
})

const emit = defineEmits(['apply'])

const empty = {
  profession: '',
  city: '',
  photo: '',
  name: '',
  phone: '',
  email: '',
  birthdate: '',
  educationLevel: '',
  salary: '',
  skills: '',
  about: '',
  educations: [],
  status: 'Новый'
}

const resume = reactive({ ...empty })

watch(
  () => props.initial,
  (val) => {
    if (val) {
      Object.assign(
        resume,
        JSON.parse(JSON.stringify(val))
      )
    }
  },
  { immediate: true }
)

function apply() {
  emit('apply', JSON.parse(JSON.stringify(resume)))
}
</script>

<style scoped>
.resume-wrapper {
  max-width: 1000px;
  margin: 40px auto;
  padding: 30px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: system-ui, sans-serif;
}

.resume-content {
  display: flex;
  gap: 40px;
}
</style>
