import mongoose, { Schema } from 'mongoose'
import { ICertification } from '@/types'

const CertificationSchema = new Schema<ICertification>({
  name: {
    type: String,
    required: [true, 'Certification name is required'],
    trim: true,
    maxlength: [100, 'Certification name cannot exceed 100 characters']
  },
  issuer: {
    type: String,
    required: [true, 'Issuer is required'],
    trim: true,
    maxlength: [100, 'Issuer cannot exceed 100 characters']
  },
  issueDate: {
    type: Date,
    required: [true, 'Issue date is required']
  },
  expiryDate: {
    type: Date,
    validate: {
      validator: function(this: ICertification, v: Date) {
        return !v || v > this.issueDate
      },
      message: 'Expiry date must be after issue date'
    }
  },
  credentialId: {
    type: String,
    trim: true,
    maxlength: [100, 'Credential ID cannot exceed 100 characters']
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
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  }
}, {
  timestamps: true
})

// Ensure indexes
CertificationSchema.index({ issueDate: -1 })
CertificationSchema.index({ issuer: 1, issueDate: -1 })

export default mongoose.models.Certification || mongoose.model<ICertification>('Certification', CertificationSchema)