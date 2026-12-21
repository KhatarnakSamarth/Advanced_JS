import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Employee name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [50, 'Name cannot exceed 50 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
        },
        position: {
            type: String,
            required: true,
            trim: true,
        },
        department: {
            type: String,
            required: true,
            enum: ['Engineering', 'HR', 'Sales', 'Marketing', 'Finance'],
            default: 'Engineering',
        },
        salary: {
            type: Number,
            required: true,
            min: [150, 'Salary must be at least 150'],
            max: [100000, 'Salary cannot exceed 100000'],
        }
    },
    { timestamps: true }
);

const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;