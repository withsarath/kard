import mongoose,{Schema, type Document, type Model} from "mongoose";

export interface INote extends Document {
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

const noteSchema = new Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    }
});

const Note: Model<INote> = mongoose.models.Note || mongoose.model<INote>("Note", noteSchema);

export default Note;