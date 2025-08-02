import mongoose, { Schema } from 'mongoose'
import { IExperience } from '@/types'

const ExperienceSchema = new Schema<IExperience>({
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  position: {
    type: String,
    required: [true, 'Position is required'],
    trim: true,
    maxlength: [100, 'Position cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    validate: {
      validator: function(this: IExperience, v: Date) {
        return !v || v > this.startDate
      },
      message: 'End date must be after start date'
    }
  },
  current: {
    type: Boolean,
    default: false
  },
  url: {
    type: String,
    validate: {
      validator: function(v: string) {
        return !v || /^https?:\/\/.+/.test(v)
      },
      message: 'Please enter a valid URL'
    }
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
    maxlength: [100, 'Location cannot exceed 100 characters']
  },
  skills: [{
    type: String,
    required: true,
    trim: true
  }]
}, {
  timestamps: true
})

// Ensure indexes
ExperienceSchema.index({ startDate: -1 })
ExperienceSchema.index({ current: -1, startDate: -1 })

export default mongoose.models.Experience || mongoose.model<IExperience>('Experience', ExperienceSchema)