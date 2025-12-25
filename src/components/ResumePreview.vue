<template>
  <div class="resume-preview">
    <div v-if="resume.photo" class="photo">
      <img :src="resume.photo" alt="Фото" />
    </div>

    <h3>{{ resume.name || 'ФИО' }}</h3>
    <p class="profession">{{ resume.profession || 'Профессия' }}</p>

    <ul class="main-list">
      <li><b>Город:</b> {{ resume.city }}</li>
      <li><b>Телефон:</b> {{ resume.phone }}</li>
      <li><b>Email:</b> {{ resume.email }}</li>
      <li><b>Дата рождения:</b> {{ resume.birthdate }}</li>
      <li><b>Уровень образования:</b> {{ resume.educationLevel }}</li>
      <li><b>Желаемая зарплата:</b> {{ resume.salary }}</li>
      <li><b>Ключевые навыки:</b> {{ resume.skills }}</li>
    </ul>

    <div
      v-if="resume.educations && resume.educations.length"
      class="education-section"
    >
      <h4>Образование</h4>

      <div
        v-for="(edu, index) in resume.educations"
        :key="index"
        class="edu-preview"
      >
        <div class="edu-title">
          Место обучения {{ index + 1 }}
        </div>

        <div v-if="edu.place" class="edu-row">
          <span>Учебное заведение:</span>
          <span>{{ edu.place }}</span>
        </div>

        <div v-if="edu.faculty" class="edu-row">
          <span>Факультет:</span>
          <span>{{ edu.faculty }}</span>
        </div>

        <div v-if="edu.spec" class="edu-row">
          <span>Специализация:</span>
          <span>{{ edu.spec }}</span>
        </div>

        <div v-if="edu.year" class="edu-row">
          <span>Год окончания:</span>
          <span>{{ edu.year }}</span>
        </div>
      </div>
    </div>

    <div class="about">
      <b>О себе:</b>
      <p>{{ resume.about }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  resume: Object
})
</script>

<style scoped>
.resume-preview {
  flex: 1;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.photo img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 10px;
}

.profession {
  font-weight: 600;
  margin-bottom: 10px;
}

.main-list {
  padding-left: 18px;
}

.education-section {
  margin-top: 20px;
}

.education-section h4 {
  margin-bottom: 10px;
}

.edu-preview {
  margin-bottom: 12px;
  padding: 12px;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
}

.edu-title {
  font-weight: 600;
  margin-bottom: 8px;
}

.edu-row {
  display: flex;
  gap: 8px;
  font-size: 14px;
  margin-bottom: 4px;
}

.edu-row span:first-child {
  min-width: 140px;
  color: #555;
}

.about {
  margin-top: 20px;
}
</style>
