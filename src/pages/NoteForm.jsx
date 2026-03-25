import {useState,useEffect} from 'react'
import { createNote,getNote,updateNote } from '../assets/services/noteService'
import { useNavigate,useParams } from 'react-router-dom'

export default function NoteForm() {

    const [note,setNote] = useState({title:"",content:""})
    const navigate = useNavigate();
    const {id} = useParams();

    useEffect(()=>{
        if(id){
            getNote(id).then(res=>setNote(res.data))
        }

    },[id])

    const handleChange=(e) =>{
        setNote({...note,[e.target.name]:e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if(id){
            await updateNote(id,note)
        }
        else{
            await createNote(note)

        }
        
        
        navigate("/")
    }

  return (
    <div className="page">
        <form className="card note-form" onSubmit={handleSubmit}>
            <h3>{id ? "Notu Güncelle" : "Not Ekle"}</h3>
            <input name='title' value={note.title} onChange={handleChange} placeholder='Başlık' />
            <input name="content" value={note.content} onChange={handleChange} placeholder='İçerik' />
            <div className="actions">
            <button className="btn btn-primary" type='submit'>{id ? "Güncelle":"Kaydet"}</button>
            <button className="btn btn-ghost" type='button' onClick={() => navigate(-1)}>Vazgeç</button>
            </div>
        </form>
    </div>
  )
}
