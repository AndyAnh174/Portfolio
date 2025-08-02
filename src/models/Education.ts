import mongoose, { Schema } from 'mongoose'
import { IEducation } from '@/types'

const EducationSchema = new Schema<IEducation>({
  institution: {
    type: String,
    required: [true, 'Institution name is required'],
    trim: true,
    maxlength: [100, 'Institution name cannot exceed 100 characters']
  },
  degree: {
    type: String,
    required: [true, 'Degree is required'],
    trim: true,
    maxlength: [100, 'Degree cannot exceed 100 characters']
  },
  field: {
    type: String,
    required: [true, 'Field of study is required'],
    trim: true,
    maxlength: [100, 'Field cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    validate: {
      validator: function(this: IEducation, v: Date) {
        return !v || v > this.startDate
      },
      message: 'End date must be after start date'
    }
  },
  current: {
    type: Boolean,
    default: false
  },
  gpa: {
    type: Number,
    min: [0, 'GPA cannot be negative'],
    max: [4.0, 'GPA cannot exceed 4.0']
  }
}, {
  timestamps: true
})

// Ensure indexes
EducationSchema.index({ startDate: -1 })
EducationSchema.index({ current: -1, startDate: -1 })

export default mongoose.models.Education || mongoose.model<IEducation>('Education', EducationSchema)