import { useEffect,useState } from "react"
import { useParams,useNavigate } from "react-router-dom"
import { deleteNote, getNote } from "../assets/services/noteService"


export default function NoteDetails() {

    const [note,setNote] = useState(null)
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        getNote(id).then(res=>setNote(res.data))
    },[])

    const handleDelete = async (id) =>{
        await deleteNote(id)
        navigate("/")
    }

    if(!note) return <div className="page"><div className="card loading">Yükleniyor...</div></div>
  return (
    <div className="page">
        <div className="card detail-card">
        <h2>Not Detay</h2>
        <p><strong>Başlık :</strong> {note.title}</p>
        <p><strong>İçerik :</strong> {note.content}</p>
        <p><strong>Tarih :</strong> {note.createdAt}</p>
        <div className="actions">
        <button className="btn btn-danger" onClick={()=>handleDelete(note.id)}>Sil</button>
        <button className="btn btn-ghost" onClick={()=>navigate(-1)}>Geri</button>
        </div>
        </div>

    </div>
  )
}
