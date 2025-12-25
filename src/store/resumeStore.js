import { defineStore } from 'pinia'

export const useResumeStore = defineStore('resume', {
  state: () => ({
    resumes: JSON.parse(localStorage.getItem('resumes')) || []
  }),

  actions: {
    addResume(resume) {
      resume.id = Date.now()
      resume.status = resume.status || 'Новый'
      this.resumes.push(resume)
      this.save()
    },

    updateResume(resume) {
      const i = this.resumes.findIndex(r => r.id === resume.id)
      if (i !== -1) {
        this.resumes[i] = resume
        this.save()
      }
    },

    save() {
      localStorage.setItem('resumes', JSON.stringify(this.resumes))
    }
  }
})
