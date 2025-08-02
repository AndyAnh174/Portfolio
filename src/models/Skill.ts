import mongoose, { Schema } from 'mongoose'
import { ISkill } from '@/types'

const SkillSchema = new Schema<ISkill>({
  name: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true,
    maxlength: [50, 'Skill name cannot exceed 50 characters']
  },
  level: {
    type: String,
    required: [true, 'Skill level is required'],
    enum: ['beginner', 'intermediate', 'advanced', 'expert']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    maxlength: [50, 'Category cannot exceed 50 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  yearsOfExperience: {
    type: Number,
    required: [true, 'Years of experience is required'],
    min: [0, 'Years of experience cannot be negative'],
    max: [50, 'Years of experience cannot exceed 50']
  }
}, {
  timestamps: true
})

// Ensure indexes
SkillSchema.index({ category: 1, level: -1 })
SkillSchema.index({ name: 'text' })

export default mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema)