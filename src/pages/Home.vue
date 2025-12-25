<template>
  <div class="resume-wrapper">
    <router-link class="add" to="/add">
      Новое резюме
    </router-link>

    <div class="columns">
      <div
        v-for="s in statuses"
        :key="s"
        class="column"
      >
        <h3>
          {{ s }}
          <span class="count">
            ({{ countByStatus(s) }})
          </span>
        </h3>

        <div
          v-for="r in byStatus(s)"
          :key="r.id"
          class="card"
        >
          <img v-if="r.photo" :src="r.photo" />
          <p class="profession">{{ r.profession }}</p>
          <p class="name">{{ r.name }}</p>

          <router-link
            class="edit"
            :to="`/edit/${r.id}`"
          >
            Редактировать
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useResumeStore } from '@/store/resumeStore'

const store = useResumeStore()

const statuses = [
  'Новый',
  'Назначено собеседование',
  'Принят',
  'Отказ'
]

const byStatus = status =>
  store.resumes.filter(r => r.status === status)

const countByStatus = status =>
  store.resumes.filter(r => r.status === status).length
</script>

<style scoped>
.add {
  display: inline-block;
  margin-bottom: 20px;
  color: #4a90e2;
  text-decoration: none;
  font-size: 15px;
}

.columns {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.column h3 {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
}

.count {
  font-weight: normal;
  font-size: 14px;
  color: #666;
}

.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  background: #fff;
  margin-bottom: 12px;
}

.card img {
  width: 90px;
  height: 90px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 10px;
}

.profession {
  font-weight: 600;
  margin: 4px 0;
}

.name {
  margin: 2px 0;
}

.edit {
  display: inline-block;
  margin-top: 6px;
  color: #4a90e2;
  text-decoration: none;
  font-size: 14px;
}
</style>
