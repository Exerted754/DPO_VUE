<template>
  <form class="resume-form">
    <label>
      Профессия
      <input v-model="m.profession" type="text" />
    </label>

    <label>
      Город
      <input v-model="m.city" type="text" />
    </label>

    <label>
      Ссылка на фото
      <input v-model="m.photo" type="text" />
    </label>

    <label>
      ФИО
      <input v-model="m.name" type="text" />
      <span v-if="errors.name" class="error">{{ errors.name }}</span>
    </label>

    <label>
      Телефон
      <input v-model="m.phone" type="text" placeholder="+7XXXXXXXXXX" />
      <span v-if="errors.phone" class="error">{{ errors.phone }}</span>
    </label>

    <label>
      Email
      <input v-model="m.email" type="email" />
      <span v-if="errors.email" class="error">{{ errors.email }}</span>
    </label>

    <label>
      Дата рождения
      <input v-model="m.birthdate" type="date" />
    </label>

    <!-- ✅ СТАТУС -->
    <label>
      Статус
      <select v-model="m.status">
        <option>Новый</option>
        <option>Назначено собеседование</option>
        <option>Принят</option>
        <option>Отказ</option>
      </select>
    </label>

    <label>
      Уровень образования
      <select v-model="m.educationLevel">
        <option value="">Выберите уровень</option>
        <option>Среднее</option>
        <option>Среднее специальное</option>
        <option>Неоконченное высшее</option>
        <option>Высшее</option>
      </select>
    </label>

    <div v-if="showExtraEducation" class="extra-edu">
      <div
        v-for="(edu, index) in m.educations"
        :key="index"
        class="edu-block"
      >
        <div class="edu-header">
          <b>Место обучения {{ index + 1 }}</b>
          <button
            type="button"
            class="remove"
            @click="removeEducation(index)"
          >
            ✕
          </button>
        </div>

        <label>
          Учебное заведение
          <input v-model="edu.place" />
        </label>

        <label>
          Факультет
          <input v-model="edu.faculty" />
        </label>

        <label>
          Специализация
          <input v-model="edu.spec" />
        </label>

        <label>
          Год окончания
          <input v-model="edu.year" />
        </label>
      </div>

      <button type="button" class="add" @click="addEducation">
        Указать ещё одно место обучения
      </button>
    </div>

    <label>
      Желаемая зарплата
      <input v-model="m.salary" />
    </label>

    <label>
      Ключевые навыки
      <input v-model="m.skills" />
    </label>

    <label>
      О себе
      <textarea v-model="m.about" rows="3"></textarea>
    </label>

    <button type="button" class="apply" @click="onApply">
      Применить
    </button>
  </form>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: Object
})

const emit = defineEmits(['update:modelValue', 'apply'])

const m = computed({
  get: () => props.modelValue,
  set: v => emit('update:modelValue', v)
})

const errors = ref({})

const showExtraEducation = computed(() =>
  ['Среднее специальное', 'Неоконченное высшее', 'Высшее']
    .includes(m.value.educationLevel)
)

function addEducation() {
  m.value.educations.push({
    place: '',
    faculty: '',
    spec: '',
    year: ''
  })
}

function removeEducation(index) {
  m.value.educations.splice(index, 1)
}

function onApply() {
  errors.value = {}

  if (!m.value.name) errors.value.name = 'Введите ФИО'
  if (!/^\+7\d{10}$/.test(m.value.phone || ''))
    errors.value.phone = 'Телефон: +7XXXXXXXXXX'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.email || ''))
    errors.value.email = 'Некорректный email'

  if (Object.keys(errors.value).length) return

  emit('apply')
}
</script>

<style scoped>
.resume-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

label {
  display: flex;
  flex-direction: column;
  font-size: 14px;
}

input,
textarea,
select {
  margin-top: 4px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}

.error {
  color: #d9534f;
  font-size: 13px;
  margin-top: 4px;
}

.extra-edu {
  padding-left: 10px;
  border-left: 3px solid #e0e0e0;
}

.edu-block {
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.edu-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.add {
  background: none;
  border: none;
  color: #4a90e2;
  cursor: pointer;
}

.remove {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #999;
}

.apply {
  margin-top: 15px;
  padding: 10px;
  background: #4a90e2;
  color: #fff;
  border: none;
  border-radius: 4px;
}
</style>
